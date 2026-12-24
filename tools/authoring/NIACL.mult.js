// NIACL: house multiple derivation (PLAYBOOK §4, §7c; non-life set note at the top of STARHEALTH.ctx.js).
//   Primary P/B: price / next full fiscal year's book value per share (reported net worth, which excludes the fair value change
//     account; actuals from the patched model, then our forecasts) at the house points (forwardSeries: every 5th weekly close),
//     from 1-Apr-2021 to 30-Sep-2026. Book does not collapse, so no trough test.
//   P/B move: each peer's trailing P/B at the 30-Sep-2026 close (exchange close / Screener's exact "Book value" series) vs its
//     own median over the SAME window (weekly closes from 1-Apr-2021), as STARHEALTH's note prescribes (NTPC.mult.js method).
//     Non-life names usable over the window: ICICIGI, GICRE (NIACL excludes itself; STARHEALTH listed Dec-2021, GODIGIT May-2024,
//     NIVABUPA Nov-2024: too recent). Two names, so the thin-peer rule widens to the listed life insurers on P/B (HDFCLIFE, SBILIFE,
//     ICICILIFE), as the note says; LICI (listed May-2022) is a sensitivity row.
//   P/E (cross-check): forwardMedian (trough rule) x the P/E move of the same five names over the same window (Screener P/E series).
//   Adjusted book (sensitivity): net worth + total FVCA after tax at 25.17%, the "with unrealised gains" form.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian, forwardMedianPb } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NIACL.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'NIACL', 'research', 'company.json'), 'utf8'));
const ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', SH = 164.8, TAX = 0.2517;
const SET = ['ICICIGI', 'GICRE', 'HDFCLIFE', 'SBILIFE', 'ICICILIFE'], NONLIFE = ['ICICIGI', 'GICRE'];
const CLOSE_KEY = { ICICILIFE: 'ICICIPRULI' };
const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100, k = f => 1 + f / 100;
const half = x => Math.round(x * 2) / 2, p05 = x => Math.round(x * 20) / 20;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const pxAt = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x > d) break; v = p; } return v; };

// ---- Own forward P/B on reported book (house points) and on adjusted book (with FVCA after tax)
// forwardMedianPb rounds each point to 0.1x (forwardSeries); we take its dates and recompute each point on exact book.
const FPB = forwardMedianPb('NIACL', M, { from: FROM });
const F = M.forecast.F, A = M.annual, BH = C.bookHistory.rows, fvJun26 = BH.at(-1).fvcaTotal;
const BV = {}; A.labels.forEach((l, i) => { BV[2000 + +l.slice(2, 4)] = A.bvps[i]; }); F.years.forEach((y, i) => { BV[2000 + +y.slice(2, 4)] = F.bvps[i]; });
const pxAll0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'NIACL', 'screener.json'), 'utf8')).charts.price.Price.filter(([d]) => d <= ASOF);
const sPb = FPB.series.map(([d]) => [d, pxAt(pxAll0, d) / BV[fyOf(d)]]), HPB = stat(sPb);
const ADJ = {}; BH.filter(r => r.date.endsWith('-03-31')).forEach(r => { ADJ[+r.date.slice(0, 4)] = (r.netWorth + (r.fvcaSh + r.fvcaPh) * (1 - TAX)) / SH; });
F.years.forEach((y, i) => { ADJ[2000 + +y.slice(2, 4)] = F.bvps[i] + fvJun26 * (1 - TAX) / SH; });
const S = raw('NIACL'), pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF);
const pts = sPb.map(x => x[0]);
const sAdj = pts.map(d => [d, pxAt(pxAll, d) / ADJ[fyOf(d)]]), HADJ = stat(sAdj);
const sPbW5 = sPb.filter(([d]) => d >= W5), HPB5 = stat(sPbW5);
const byFy = Object.entries(sPb.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {})).map(([key, s]) => [key, stat(s).med, s.length, stat(s).min, stat(s).max]);
const nowPb = closes.NIACL / ((F.bvps[0] + F.bvps[1]) / 2), nowPbFwd = closes.NIACL / F.bvps[0];
const pbLong = forwardSeries('NIACL', M, 'bvps').filter(([d]) => d >= '2019-04-01');

// ---- Peer P/B and P/E moves (exact book; Screener P/E series)
const pbRow = (s, from) => { const X = raw(s), bv = (X.charts.pb['Book value'] || []).filter(([, v]) => v > 0), px = X.charts.price.Price;
  const bvAt = d => pxAt(bv, d), v = px.filter(([d, p]) => d >= from && d <= ASOF && p).map(([d, p]) => p / bvAt(d)).filter(x => x > 0 && isFinite(x));
  const c = closes[CLOSE_KEY[s] || s], cur = c / bvAt(ASOF), med = medI(v); return { s, close: c, bv: bvAt(ASOF), cur, med, move: (cur / med - 1) * 100, n: v.length }; };
const peRow = (s, from) => { const X = raw(s), pe = (X.charts.pe?.['Price to Earning'] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0), med = medI(pe.map(x => x[1]));
  const cur = pxAt(pe, ASOF) * (closes[CLOSE_KEY[s] || s] / pxAt(X.charts.price.Price, ASOF)); return { s, cur, med, move: (cur / med - 1) * 100, max: Math.max(...pe.map(x => x[1])) }; };
const factor = (set, fn, from) => { const rows = set.map(s => fn(s, from)); return { rows, f: medI(rows.map(r => r.move)) }; };
const PB = factor(SET, pbRow, FROM), PBNL = factor(NONLIFE, pbRow, FROM), PB5 = factor(SET, pbRow, W5), PBLICI = factor([...SET, 'LICI'], pbRow, FROM);
const PE = factor(NONLIFE, peRow, FROM), PEALL = factor(SET, peRow, FROM), OWN = pbRow('NIACL', FROM);

// ---- P/E cross-check: own forward P/E median (trough rule) x the P/E move
const FM = forwardMedian('NIACL', M, { from: FROM });
const MULT = {
  pb: { base: p05(HPB.med * k(PB.f)), bull: p05(HPB.p75 * k(PB.f)), bear: p05(HPB.p25 * k(PB.f)) },
  pe: { base: half(FM.median * k(PE.f)), bull: half(pctl(FM.series.map(x => x[1]), 0.75) * k(PE.f)), bear: half(pctl(FM.series.map(x => x[1]), 0.25) * k(PE.f)) },
};
const bookT = (F.bvps[1] + F.bvps[2]) / 2, adjT = (ADJ[2028] + ADJ[2029]) / 2, tp = m => Math.round(m * bookT / 5) * 5;
const SENS = [
  ['Base: own forward P/B median since Apr-2021 x five insurers\' P/B move (same window)', HPB.med, PB.f, bookT],
  ['Non-life peers only (ICICIGI, GICRE): the set before the thin-peer widening', HPB.med, PBNL.f, bookT],
  ['Five-year window (from 30-Sep-2021) for own median and peers', HPB5.med, PB5.f, bookT],
  ['Set plus LICI (listed May-2022; its window is shorter)', HPB.med, PBLICI.f, bookT],
  ['No sector move (not the rule)', HPB.med, 0, bookT],
  ['NIACL\'s own move instead of the sector\'s (not the rule)', HPB.med, OWN.move, bookT],
  ['Adjusted book (net worth + FVCA after tax; FVCA held at Jun-26) x the same move', HADJ.med, PB.f, adjT],
].map(([t, med, f, b]) => ({ t, med, f, m: p05(med * k(f)), b, tp: tp(p05(med * k(f))) * b / bookT }));
SENS.forEach(s => { s.tp = Math.round(s.m * s.b / 5) * 5; });

module.exports = { PEALL, BV, ASOF, FROM, W5, SET, NONLIFE, SH, TAX, M, F, FPB, sPb, HPB, HPB5, sAdj, HADJ, ADJ, fvJun26, byFy, nowPb, nowPbFwd, pbLong, PB, PBNL, PB5, PBLICI, PE, OWN, FM, MULT, SENS, bookT, adjT, medI, pctl, stat, r1, r2, k, half, p05, fyOf, pxAt };
if (require.main === module) {
  console.log('HPB', JSON.stringify(HPB), 'HPB5', r2(HPB5.med), 'HADJ', JSON.stringify(HADJ), 'nowPb Sep-28E', r2(nowPb), 'fwd', r2(nowPbFwd));
  console.log('byFy', JSON.stringify(byFy.map(x => [x[0], r2(x[1]), x[2], r2(x[3]), r2(x[4])])));
  for (const [n, P] of Object.entries({ PB, PBNL, PB5, PBLICI, PE })) console.log(n, r2(P.f), P.rows.map(r => `${r.s} ${r2(r.cur)}/${r2(r.med)} ${r1(r.move)}%${r.max ? ' max' + r1(r.max) : ''}`).join(' | '));
  console.log('OWN', r2(OWN.cur), r2(OWN.med), r1(OWN.move), 'FM', JSON.stringify({ med: FM.median, all: FM.medianAll, tr: FM.troughYears, n: FM.series.length }));
  console.log('MULT', JSON.stringify(MULT), 'bookT', r1(bookT), 'adjT', r1(adjT), 'ADJ', JSON.stringify(Object.fromEntries(Object.entries(ADJ).map(([a, b]) => [a, r1(b)]))));
  SENS.forEach(s => console.log(' ', r2(s.med), r1(s.f), '->', s.m, 'x', r1(s.b), '=', s.tp, s.t));
}
