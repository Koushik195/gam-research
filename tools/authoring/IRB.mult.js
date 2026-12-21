// IRB: own one-year-forward P/B since Apr-2021 and the peer P/B factor on exact book (method note: top of IRB.ctx.js).
//   Own series: price / the next full fiscal year's book value per share (net worth / 1,207.8 cr shares; actuals, then our
//   base-case forecasts) at the house points (every 5th weekly close, valuation-blend forwardSeries), not rounded.
//   Screener's prices are adjusted for the 2023 split and the Apr-2026 bonus; book is divided by today's share count.
//   Book value does not collapse, so there is no trough test. No turnaround (EPS positive every year since FY21).
//   Factor: each peer's trailing P/B at the 30-Sep-2026 close (exchange close / Screener's exact "Book value" series) vs
//   its own median over the window (weekly closes / book value then published); median of the moves. Same code as
//   DLF.mult.js / NHPC.mult.js.
//   Revaluation flag: in Dec-2024 the trust stakes were written up to fair value (Rs5,804 cr after tax, Rs4.81 a share).
//   Dates before 1-Apr-2023 use FY23/FY24 book, which is before the write-up; the row "old books marked up" adds the
//   gain to those books (hindsight, so a sensitivity row, not the base).
const fs = require('fs');
const path = require('path');
const { forwardSeries } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IRB.json'), 'utf8'));
const ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', W24 = '2024-04-01', L12 = '2025-10-01';
const CONS4 = ['LT', 'KPIL', 'HGINFRA', 'AHLUCONT'], CONS = [...CONS4, 'NCC'];
const POWER = ['NTPC', 'POWERGRID', 'TATAPOWER', 'JSWENERGY', 'NHPC', 'TORNTPOWER', 'NLCINDIA', 'SJVN', 'CESC', 'NAVA'];
const SET = [...CONS, ...POWER]; // base: the two settled sets together (thin-peer rule; see IRB.ctx.js)
const PORTS = ['ADANIPORTS', 'CONCOR', 'GPPL'], ROADS = ['HGINFRA', 'PNCINFRA', 'KNRCON'];
const A = M.annual, F = M.forecast.F, SH = 1207.8, FVGAIN = 5804.13;
const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100, k = f => 1 + f / 100, p05 = x => Math.round(x * 20) / 20;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const pxAt = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x > d) break; if (p != null) v = +p; } return v; };

// ---- Book value per share by fiscal year: actual net worth / shares in issue today, then base-case forecasts
const BV = {}, BVADJ = {};
A.labels.forEach((l, i) => { BV[yr(l)] = A.netWorth[i] / SH; });
F.years.forEach((y, i) => { BV[yr(y)] = F.bvps[i]; });
Object.keys(BV).forEach(y => { BVADJ[y] = BV[y] + (+y <= 2024 ? FVGAIN / SH : 0); });

// ---- Own forward P/B at the house points (and on every weekly close, as a check)
const S = raw('IRB'), pts = forwardSeries('IRB', M, 'bvps').map(x => x[0]);
const pxAll = S.charts.price.Price.filter(([d, p]) => d <= ASOF && p != null).map(([d, p]) => [d, +p]);
const ser = (dates, from, to = '9999', bv = BV) => dates.filter(d => d >= from && d < to).map(d => [d, pxAt(pxAll, d) / bv[fyOf(d)]]);
const sPb = ser(pts, FROM), HPB = stat(sPb), HPB_24 = stat(ser(pts, W24)), HPB_L12 = stat(ser(pts, L12)), HPB_ADJ = stat(ser(pts, FROM, '9999', BVADJ));
const sAll = ser(pxAll.map(x => x[0]), FROM), HPB_ALL = stat(sAll);
const byFy = Object.entries(sPb.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {})).map(([key, s]) => { const t = stat(s); return [key, t.med, t.n, t.min, t.max]; });
const nowFwd = closes.IRB / BV[fyOf(ASOF)], nowTrail = closes.IRB / BV[2026];

// ---- Peer P/B factor on exact book values
const pbRow = (s, from) => { const X = raw(s), bv = (X.charts.pb['Book value'] || []).filter(([, v]) => v > 0), px = X.charts.price.Price;
  const bvAt = d => pxAt(bv, d), v = px.filter(([d, p]) => d >= from && d <= ASOF && p && bvAt(d)).map(([d, p]) => p / bvAt(d)).filter(x => x > 0 && isFinite(x));
  const cur = closes[s] / bvAt(ASOF), med = medI(v); return { s, name: X.name, px: closes[s], bv: bvAt(ASOF), cur, med, move: (cur / med - 1) * 100, n: v.length }; };
const pbFactor = (from, set = SET) => { const rows = set.map(s => pbRow(s, from)); return { rows, f: medI(rows.map(r => r.move)) }; };
const PB5 = pbFactor(W5), PB24 = pbFactor(W24), PBL12 = pbFactor(L12), OWNPB = pbRow('IRB', W5);
const PB5_CONS = pbFactor(W5, CONS), PB5_C4 = pbFactor(W5, CONS4), PB5_POWER = pbFactor(W5, POWER), PB5_PORTS = pbFactor(W5, [...SET, ...PORTS]), PB5_ROADS = pbFactor(W5, ROADS);

// ---- Derived multiple: own median x five-year factor, to 0.05x; bull / bear = p75 / p25 x the same factor
const MULT = { base: p05(HPB.med * k(PB5.f)), bull: p05(HPB.p75 * k(PB5.f)), bear: p05(HPB.p25 * k(PB5.f)), raw: HPB.med * k(PB5.f) };
const SENS = [
  ['**Base: own forward P/B median since Apr-2021 × five-year P/B move of the widened set (five construction + ten power names)**', HPB.med, PB5.f, 'The rule'],
  ['Construction set only (L&T, Kalpataru, H.G. Infra, Ahluwalia, NCC)', HPB.med, PB5_CONS.f, '**Peer-set flag.** The group brokers cover IRB in, but contractors hold few assets; 15% of IRB\'s EBITDA is construction'],
  ['Power set only (ten owners of long-lived regulated assets)', HPB.med, PB5_POWER.f, 'Sub-set: IRB as an asset owner'],
  ['Widened set plus Adani Ports, Concor and Gujarat Pipavav', HPB.med, PB5_PORTS.f, 'Adds port and rail-terminal owners; not a settled set'],
  ['Old books marked up for the Dec-2024 revaluation (₹4.81 a share added to FY23 and FY24 book)', HPB_ADJ.med, PB5.f, '**Revaluation flag.** Makes the early years comparable with today\'s fair-value book; uses hindsight'],
  ['Construction set as NCC used it (four peers, without NCC)', HPB.med, PB5_C4.f, 'Sub-set'],
  ['Road developers only: H.G. Infra, PNC Infratech, KNR Constructions', HPB.med, PB5_ROADS.f, 'PNC and KNR are outside the settled set (distorted earnings); shows how far road builders have fallen'],
  ['No sector adjustment', HPB.med, 0, 'Not the rule'],
  ['Window from 1-Apr-2024 × peers\' same-window move', HPB_24.med, PB24.f, 'After the 2024 peak; not the rule'],
  ['Last twelve months only × peers\' same-window move', HPB_L12.med, PBL12.f, 'Not the rule; shows where the market is now'],
  ['IRB\'s own five-year move instead of the peers\'', HPB.med, OWNPB.move, 'Not the rule (no blending in of the stock\'s own move)'],
  ['Every weekly close instead of the house points', HPB_ALL.med, PB5.f, 'Check on the sampling'],
].map(([name, med, f, why]) => ({ name, med, f, m: p05(med * k(f)), why }));

module.exports = { ASOF, FROM, W5, W24, L12, SET, CONS, CONS4, POWER, PORTS, ROADS, SH, FVGAIN, M, BV, BVADJ, sPb, sAll, HPB, HPB_24, HPB_L12, HPB_ADJ, HPB_ALL, byFy, nowFwd, nowTrail, PB5, PB24, PBL12, PB5_CONS, PB5_C4, PB5_POWER, PB5_PORTS, PB5_ROADS, OWNPB,
  MULT, SENS, medI, pctl, stat, r1, r2, k, p05, fyOf, pxAt, pxAll, closes, raw };
if (require.main === module) {
  console.log('HPB', JSON.stringify(HPB, (q, v) => (typeof v === 'number' ? r2(v) : v)), 'ALL', r2(HPB_ALL.med), HPB_ALL.n, 'W24', r2(HPB_24.med), 'L12', r2(HPB_L12.med), 'ADJ', r2(HPB_ADJ.med));
  console.log('byFy', byFy.map(x => `${x[0]} ${r2(x[1])} (${x[2]}) ${r2(x[3])}-${r2(x[4])}`).join(' | '), '| now fwd', r2(nowFwd), 'trail', r2(nowTrail));
  console.log('PB5', r2(PB5.f), PB5.rows.map(r => `${r.s} ${r2(r.cur)}/${r2(r.med)} ${r1(r.move)}`).join(' | '));
  console.log('CONS', r2(PB5_CONS.f), 'C4', r2(PB5_C4.f), 'POWER', r2(PB5_POWER.f), 'PORTS', r2(PB5_PORTS.f), 'ROADS', r2(PB5_ROADS.f), 'W24', r2(PB24.f), 'L12', r2(PBL12.f), 'OWN', r1(OWNPB.move), 'MULT', JSON.stringify(MULT));
  SENS.forEach(s => console.log(' ', r2(s.med), r2(s.f), '->', s.m, s.name));
}
