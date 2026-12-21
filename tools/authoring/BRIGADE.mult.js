// BRIGADE: derivation of the target multiple. Follows the large-developer method note at the top of DLF.ctx.js (points 3-5)
// and the realty peer set at the top of EMBDL.ctx.js; form copied from LODHA.mult.js. As of 30-Sep-2026.
//   Own multiple: one-year-forward P/B = price / next full fiscal year's book value per share (owners' equity; actuals from
//     the model, then our forecasts), exact, at the house points (every 5th weekly close, valuation-blend forwardSeries),
//     from 1-Apr-2021. All prices and per-share figures are on the share count after the 1:3 bonus of June 2026.
//   Sector factor: realty set excluding BRIGADE (DLF, LODHA, GODREJPROP, PRESTIGE, OBEROIRLTY, PHOENIXLTD, SOBHA): each
//     peer's P/B at the 30-Sep-2026 close vs its own median since 30-Sep-2021 on weekly closes, exact book; median of the moves.
//   Base = own median x (1 + factor), to 0.05x. Bull / bear = 75th / 25th percentile x the same factor. No blend, no uplift.
//   DILUTION (lead's request; DLF note point 4): two events lifted Brigade's book per share without any change in the
//     business: the Rs1,500 cr share sale of 5-Sep-2024 at Rs1,150 (Rs862.50 after the bonus), 7.3 times the book of the day,
//     and the Rs584 cr gain booked straight into equity when Brigade Hotel Ventures listed on 31-Jul-2025. PF() restates every
//     earlier point as if both had already happened (the same money raised at that day's price; the gain added to book).
//     The restated median x the same factor is a FLAGGED sensitivity row, not the base (the rule is applied as written).
//   Trough / turnaround check (EMBDL note: loss points in the P/E history): EPS was -1.65 in FY21 (Covid) and 2.70 in FY22,
//     against 8.81 in FY19. That is a dip from a normal level and back, not a structural turnaround (14-Dec decision), and the
//     no trough year falls in the P/E window: forward EPS in the window starts at FY23 (9.47), so FY21 and FY22 never serve as a forward year. Book
//     value has no trough. So the window stays at 1-Apr-2021; the window from 1-Apr-2023 is a sensitivity row.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BRIGADE.json'), 'utf8'));
const ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', LATE = '2023-04-01', L12 = '2025-10-01';
const SET = ['DLF', 'LODHA', 'GODREJPROP', 'PRESTIGE', 'OBEROIRLTY', 'PHOENIXLTD', 'SOBHA'];
const QIP = { cr: 1500, date: '2024-09-05', px: 862.5, pxOld: 1150, shares: 1.3043478 * 4 / 3, fwdFrom: '2023-04-01', trailFrom: '2024-11-13' };
const IPO = { gainCr: 583.81, date: '2025-07-31', fwdFrom: '2024-04-01', trailFrom: '2025-10-29' };
const A = M.annual, F = M.forecast.F, price = M.price.last;
const k = f => 1 + f / 100, half = x => Math.round(x * 2) / 2, p05 = x => Math.round(x * 20) / 20;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const pxAt = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x > d) break; v = p; } return v; };

// ---- Own forward P/B and P/E
const BV = {}, EPS = {}, SHN = {};
A.labels.forEach((l, i) => { BV[yr(l)] = A.bvps[i]; EPS[yr(l)] = A.eps[i]; SHN[yr(l)] = A.shares[i]; });
F.years.forEach((y, i) => { BV[yr(y)] = F.bvps[i]; EPS[yr(y)] = F.eps[i]; SHN[yr(y)] = F.shares; });
const S = raw('BRIGADE'), pts = forwardSeries('BRIGADE', M, 'eps').map(x => x[0]);
const pxAll = S.charts.price.Price.filter(([d, v]) => d < ASOF && v != null).concat([[ASOF, price]]);
// PF: book per share restated for the share sale (same money at that day's price) and the hotel-listing gain
const PF = (p, bv, n, qip, ipo) => { let eq = bv * n, sh = n; if (qip) { eq += QIP.cr; sh += QIP.cr / p; } if (ipo) eq += IPO.gainCr; return eq / sh; };
const pbAt = (d, adj) => { const p = pxAt(pxAll, d), y = fyOf(d), bv = adj ? PF(p, BV[y], SHN[y], d < QIP.fwdFrom, d < IPO.fwdFrom) : BV[y]; return p / bv; };
const pbSer = (from, to = ASOF, adj = false) => pts.filter(d => d >= from && d <= to).map(d => [d, pbAt(d, adj)]);
const sPb = pbSer(FROM), HPB = stat(sPb), sPbAdj = pbSer(FROM, ASOF, true), HPB_ADJ = stat(sPbAdj), HPB_LATE = stat(pbSer(LATE)), HPB_PRE = stat(pbSer(FROM, '2023-03-31')), HPB_L12 = stat(pbSer(L12));
const weekly = pxAll.filter(([d]) => d >= FROM).map(([d, v]) => [d, v / BV[fyOf(d)]]), HPB_WK = stat(weekly);
const byFy = Object.entries(sPb.reduce((o, [d, v], i) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v, sPbAdj[i][1]]); return o; }, {})).map(([key, s]) => [key, stat(s).med, s.length, stat(s).min, stat(s).max, stat(s.map(x => [x[0], x[2]])).med, BV[2001 + +key.slice(2)]]);
const pbNowFwd = price / BV[fyOf(ASOF)], pbTrail = price / A.bvps[A.bvps.length - 1];
const FM = forwardMedian('BRIGADE', M, { from: FROM }), HPE = stat(FM.series), HPE_LATE = stat(FM.series.filter(([d]) => d >= LATE));

// ---- Realty peers: P/B at the as-of close vs own median over a window, exact book
const bvSerOf = X => X.charts.pb['Book value'], bvAtOf = B => d => { let v = null; for (const [x, b] of B) { if (x > d) break; if (b != null) v = +b; } return v; };
const peerRow = (s, from) => { const X = raw(s), bvAt = bvAtOf(bvSerOf(X)), P = X.charts.price.Price;
  const ser = P.filter(([d, v]) => d >= from && d <= ASOF && v != null).map(([d, v]) => +v / bvAt(d)).filter(x => isFinite(x) && x > 0);
  const c = closes[s] / bvAt(ASOF), m = medI(ser); return { s, name: X.name, px: closes[s], bv: bvAt(ASOF), pb: c, med: m, move: (c / m - 1) * 100, n: ser.length }; };
const fac = (from, drop = []) => { const rows = SET.filter(s => !drop.includes(s)).map(s => peerRow(s, from)); return { rows, f: medI(rows.map(r => r.move)) }; };
const PB5 = fac(W5), PBF = fac(FROM), PBLATE = fac(LATE), PB12 = fac(L12), PB5xPhx = fac(W5, ['PHOENIXLTD']), PB5xGpl = fac(W5, ['GODREJPROP']);
// Brigade's own trailing P/B against its five-year median: as published, and restated for the two equity events
const OWNPB = peerRow('BRIGADE', W5), bvAtB = bvAtOf(bvSerOf(S));
const trailAdj = S.charts.price.Price.filter(([d, v]) => d >= W5 && d <= ASOF && v != null).map(([d, v]) => { const n = d < QIP.trailFrom ? 30.83 : 32.59; return +v / PF(+v, bvAtB(d), n, d < QIP.trailFrom, d < IPO.trailFrom); });
const OWNADJ = { med: medI(trailAdj), move: (OWNPB.pb / medI(trailAdj) - 1) * 100 };
const qipMech = { before: QIP.px / 118.44, after: QIP.px / 158.24 }; // P/B at the issue price on the books before and after (Screener book series)

// ---- Derived multiples
const MULT = { pb: { raw: HPB.med * k(PB5.f), base: p05(HPB.med * k(PB5.f)), bull: p05(HPB.p75 * k(PB5.f)), bear: p05(HPB.p25 * k(PB5.f)) },
  pe: { raw: FM.median * k(PB5.f), base: half(FM.median * k(PB5.f)), bull: half(HPE.p75 * k(PB5.f)), bear: half(HPE.p25 * k(PB5.f)) } };
const SENS = [
  { k: `**Dilution flag.** Own median restated as if the 2024 share sale and the 2025 hotel-listing gain had always been in book (${HPB_ADJ.med.toFixed(2)}x) × the same factor`, m: p05(HPB_ADJ.med * k(PB5.f)), why: 'Separates the dilution effect: the business did not change, book per share did' },
  { k: `Own median alone, no sector factor (${HPB.med.toFixed(2)}x)`, m: p05(HPB.med), why: 'No adjustment for the sector' },
  { k: `Only points priced on post-share-sale book: own median from 1-Apr-2023 (${HPB_LATE.med.toFixed(2)}x) × peers' same-window move (${PBLATE.f.toFixed(1)}%)`, m: p05(HPB_LATE.med * k(PBLATE.f)), why: '**Regime flag.** Forward book from this date includes the September 2024 share sale' },
  { k: `Before that only: own median Apr-2021 to Mar-2023 (${HPB_PRE.med.toFixed(2)}x) × five-year factor`, m: p05(HPB_PRE.med * k(PB5.f)), why: 'Priced on the old, thinner book' },
  { k: `Last twelve months: own median (${HPB_L12.med.toFixed(2)}x) × peers' same-window move (${PB12.f.toFixed(1)}%)`, m: p05(HPB_L12.med * k(PB12.f)), why: 'Short window; fully on the new book' },
  { k: `Peers' move over Brigade's own window (from 1-Apr-2021: ${PBF.f.toFixed(1)}%)`, m: p05(HPB.med * k(PBF.f)), why: 'Same window for both legs' },
  { k: `Realty set without Phoenix Mills (${PB5xPhx.f.toFixed(1)}%)`, m: p05(HPB.med * k(PB5xPhx.f)), why: 'Phoenix is a mall owner' },
  { k: `Realty set without Godrej Properties, which also raised equity (${PB5xGpl.f.toFixed(1)}%)`, m: p05(HPB.med * k(PB5xGpl.f)), why: 'Its share sale lifted its book too' },
  { k: `All weekly closes instead of the house points (${HPB_WK.med.toFixed(2)}x)`, m: p05(HPB_WK.med * k(PB5.f)), why: 'Check on the sampling' },
  { k: `Forward P/B at the 30-Sep-2026 price (${pbNowFwd.toFixed(2)}x): no change in multiple`, m: p05(pbNowFwd), why: 'Nothing changes' },
];
module.exports = { M, ASOF, FROM, W5, LATE, L12, SET, QIP, IPO, k, half, p05, medI, pctl, stat, fyOf, BV, EPS, PF, sPb, sPbAdj, HPB, HPB_ADJ, HPB_LATE, HPB_PRE, HPB_L12, HPB_WK, byFy, pbNowFwd, pbTrail,
  FM, HPE, HPE_LATE, PB5, PBF, PBLATE, PB12, PB5xPhx, PB5xGpl, OWNPB, OWNADJ, qipMech, MULT, SENS, peerRow, closes };
if (require.main === module) {
  const n2 = v => v.toFixed(2);
  console.log('own fwd P/B', JSON.stringify(HPB), 'adj', JSON.stringify(HPB_ADJ), 'weekly', n2(HPB_WK.med), 'late', n2(HPB_LATE.med), 'pre', n2(HPB_PRE.med), 'L12', n2(HPB_L12.med), 'now fwd', n2(pbNowFwd), 'trail', n2(pbTrail));
  byFy.forEach(r => console.log(' ', r[0], n2(r[1]), r[2], n2(r[3]), n2(r[4]), 'adj', n2(r[5]), 'book', n2(r[6])));
  PB5.rows.forEach((r, i) => console.log(r.s.padEnd(11), 'bv', n2(r.bv), 'pb', n2(r.pb), '5y med', n2(r.med), r.move.toFixed(1), '| own-win', PBF.rows[i].move.toFixed(1), '| late', PBLATE.rows[i].move.toFixed(1), '| L12', PB12.rows[i].move.toFixed(1)));
  console.log('BRIGADE trailing', n2(OWNPB.pb), '5y med', n2(OWNPB.med), OWNPB.move.toFixed(1), '| restated med', n2(OWNADJ.med), OWNADJ.move.toFixed(1), '| QIP mech', n2(qipMech.before), n2(qipMech.after));
  console.log('factor 5y', n2(PB5.f), 'own-win', n2(PBF.f), 'late', n2(PBLATE.f), 'L12', n2(PB12.f), 'exPhx', n2(PB5xPhx.f), 'exGpl', n2(PB5xGpl.f));
  console.log('P/E', FM.median, FM.medianAll, FM.troughYears, JSON.stringify(HPE), 'late', HPE_LATE.med);
  console.log('MULT', JSON.stringify(MULT), 'bvps', F.bvps.map(n2), 'eps', F.eps.map(n2));
  SENS.forEach(s => console.log(' ', s.m, s.k));
}
