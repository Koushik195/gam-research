// LODHA: derivation of the target multiple. Follows the large-developer method note at the top of DLF.ctx.js (points 3-5)
// and the realty peer set at the top of EMBDL.ctx.js. As of 30-Sep-2026.
//   Own multiple: one-year-forward P/B = price / next full fiscal year's book value per share (owners' equity; actuals
//     from the model, then our forecasts), exact, at the house points (every 5th weekly close, valuation-blend
//     forwardSeries). LODHA listed on 19-Apr-2021, so the window starts on 1-Aug-2021 (IPO months skipped, as MANYAVAR).
//   Sector factor: realty set excluding LODHA (DLF, GODREJPROP, PRESTIGE, OBEROIRLTY, PHOENIXLTD, BRIGADE, SOBHA): each
//     peer's P/B at the 30-Sep-2026 close vs its own median since 30-Sep-2021 on weekly closes, exact book (exchange
//     close / Screener's "Book value" series then published); median of the moves.
//   Base = own median x (1 + factor), to 0.05x. Bull / bear = 75th / 25th percentile x the same factor. No blend, no uplift.
//   Regime check: LODHA's forward P/B ran at 2.4-5.3x until mid-2023, mostly 5-7x from Jul-2023 to mid-2025, and back to 3-4x in
//     2026. EPS was never a loss (FY21 Rs0.51, FY23 Rs5.05 after an exceptional loss), so this is a re-rating and
//     de-rating, not a turnaround: the rule as written is the base; the window from 1-Jul-2023 x the peers' same-window
//     move is a flagged sensitivity row.
//   P/E (cross-check): house forwardMedian (trough years left out) from 1-Aug-2021 x the same P/B factor (the realty set
//     has no usable P/E factor: six of eight names show a P/E above 100x inside the window, EMBDL.ctx.js).
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LODHA.json'), 'utf8'));
const ASOF = '2026-09-30', LISTED = '2021-04-19', FROM = '2021-08-01', W5 = '2021-09-30', RERATE = '2023-07-01', L12 = '2025-10-01';
const SET = ['DLF', 'GODREJPROP', 'PRESTIGE', 'OBEROIRLTY', 'PHOENIXLTD', 'BRIGADE', 'SOBHA'];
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
const BV = {}, EPS = {};
A.labels.forEach((l, i) => { BV[yr(l)] = A.bvps[i]; EPS[yr(l)] = A.eps[i]; });
F.years.forEach((y, i) => { BV[yr(y)] = F.bvps[i]; EPS[yr(y)] = F.eps[i]; });
const S = raw('LODHA'), pts = forwardSeries('LODHA', M, 'eps').map(x => x[0]);
const pxAll = S.charts.price.Price.filter(([d, v]) => d <= ASOF && v != null);
const pbAt = d => pxAt(pxAll, d) / BV[fyOf(d)];
const pbSer = (from, to = ASOF) => pts.filter(d => d >= from && d <= to).map(d => [d, pbAt(d)]);
const sPb = pbSer(FROM), HPB = stat(sPb), HPB_RR = stat(pbSer(RERATE)), HPB_PRE = stat(pbSer(FROM, '2023-06-30')), HPB_L12 = stat(pbSer(L12)), HPB_LIST = stat(pbSer(LISTED));
const weekly = pxAll.filter(([d]) => d >= FROM).map(([d, v]) => [d, v / BV[fyOf(d)]]).concat([[ASOF, price / BV[fyOf(ASOF)]]]), HPB_WK = stat(weekly);
const byFy = Object.entries(sPb.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {})).map(([key, s]) => [key, stat(s).med, s.length, stat(s).min, stat(s).max]);
const pbNowFwd = price / BV[fyOf(ASOF)], pbTrail = price / A.bvps[A.bvps.length - 1];
const FM = forwardMedian('LODHA', M, { from: FROM }), HPE = stat(FM.series), HPE_RR = stat(FM.series.filter(([d]) => d >= RERATE));

// ---- Realty peers: P/B at the as-of close vs own median over a window, exact book
const peerRow = (s, from) => { const X = raw(s), B = X.charts.pb['Book value'], P = X.charts.price.Price;
  const bvAt = d => { let v = null; for (const [x, b] of B) { if (x > d) break; if (b != null) v = +b; } return v; };
  const ser = P.filter(([d, v]) => d >= from && d <= ASOF && v != null).map(([d, v]) => +v / bvAt(d)).filter(x => isFinite(x) && x > 0);
  const c = closes[s] / bvAt(ASOF), m = medI(ser); return { s, name: X.name, px: closes[s], bv: bvAt(ASOF), pb: c, med: m, move: (c / m - 1) * 100, n: ser.length }; };
const fac = (from, drop = []) => { const rows = SET.filter(s => !drop.includes(s)).map(s => peerRow(s, from)); return { rows, f: medI(rows.map(r => r.move)) }; };
const PB5 = fac(W5), PBF = fac(FROM), PBRR = fac(RERATE), PB12 = fac(L12), PB5xPhx = fac(W5, ['PHOENIXLTD']), PB5xQip = fac(W5, ['GODREJPROP', 'BRIGADE']);
const OWNPB = peerRow('LODHA', W5);

// ---- Derived multiples
const MULT = { pb: { raw: HPB.med * k(PB5.f), base: p05(HPB.med * k(PB5.f)), bull: p05(HPB.p75 * k(PB5.f)), bear: p05(HPB.p25 * k(PB5.f)) },
  pe: { raw: FM.median * k(PB5.f), base: half(FM.median * k(PB5.f)), bull: half(HPE.p75 * k(PB5.f)), bear: half(HPE.p25 * k(PB5.f)) } };
const SENS = [
  { k: `Own median alone, no sector factor (${HPB.med.toFixed(2)}x)`, m: p05(HPB.med) },
  { k: `Since the mid-2023 re-rating: own median from 1-Jul-2023 (${HPB_RR.med.toFixed(2)}x) × peers' same-window move (${PBRR.f.toFixed(1)}%) — flag`, m: p05(HPB_RR.med * k(PBRR.f)) },
  { k: `Before the re-rating only: own median Aug-2021 to Jun-2023 (${HPB_PRE.med.toFixed(2)}x) × five-year factor`, m: p05(HPB_PRE.med * k(PB5.f)) },
  { k: `Last twelve months: own median (${HPB_L12.med.toFixed(2)}x) × peers' same-window move (${PB12.f.toFixed(1)}%)`, m: p05(HPB_L12.med * k(PB12.f)) },
  { k: `Peers' move over LODHA's own window (from 1-Aug-2021: ${PBF.f.toFixed(1)}%)`, m: p05(HPB.med * k(PBF.f)) },
  { k: `Realty set without Phoenix Mills (${PB5xPhx.f.toFixed(1)}%)`, m: p05(HPB.med * k(PB5xPhx.f)) },
  { k: `Realty set without Godrej Properties and Brigade, which raised equity (${PB5xQip.f.toFixed(1)}%)`, m: p05(HPB.med * k(PB5xQip.f)) },
  { k: `All weekly closes instead of the house points (${HPB_WK.med.toFixed(2)}x)`, m: p05(HPB_WK.med * k(PB5.f)) },
  { k: `Forward P/B at the 30-Sep-2026 price (${pbNowFwd.toFixed(2)}x): no change in multiple`, m: p05(pbNowFwd) },
];
module.exports = { M, ASOF, LISTED, FROM, W5, RERATE, L12, SET, k, half, p05, medI, pctl, stat, fyOf, BV, EPS, sPb, HPB, HPB_RR, HPB_PRE, HPB_L12, HPB_LIST, HPB_WK, weekly, byFy, pbNowFwd, pbTrail,
  FM, HPE, HPE_RR, PB5, PBF, PBRR, PB12, PB5xPhx, PB5xQip, OWNPB, MULT, SENS, peerRow, closes };
if (require.main === module) {
  const n2 = v => v.toFixed(2);
  console.log('own fwd P/B', JSON.stringify(HPB), 'weekly', n2(HPB_WK.med), 'since listing', n2(HPB_LIST.med), 'RR', n2(HPB_RR.med), 'pre', n2(HPB_PRE.med), 'L12', n2(HPB_L12.med), 'now fwd', n2(pbNowFwd), 'trail', n2(pbTrail));
  byFy.forEach(r => console.log(' ', r[0], n2(r[1]), r[2], n2(r[3]), n2(r[4])));
  PB5.rows.forEach((r, i) => console.log(r.s.padEnd(11), 'bv', n2(r.bv), 'pb', n2(r.pb), '5y med', n2(r.med), r.move.toFixed(1), '| own-win', PBF.rows[i].move.toFixed(1), '| RR', PBRR.rows[i].move.toFixed(1), '| L12', PB12.rows[i].move.toFixed(1)));
  console.log('LODHA trailing', n2(OWNPB.pb), '5y med', n2(OWNPB.med), OWNPB.move.toFixed(1));
  console.log('factor 5y', n2(PB5.f), 'own-win', n2(PBF.f), 'RR', n2(PBRR.f), 'L12', n2(PB12.f), 'exPhx', n2(PB5xPhx.f), 'exQip', n2(PB5xQip.f));
  console.log('P/E', FM.median, FM.medianAll, FM.troughYears, JSON.stringify(HPE), 'RR', HPE_RR.med);
  console.log('MULT', JSON.stringify(MULT));
  SENS.forEach(s => console.log(' ', s.m, s.k));
}
