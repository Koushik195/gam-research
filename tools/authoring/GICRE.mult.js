// GICRE: house multiple derivation (PLAYBOOK §4, §7c; non-life set note at the top of STARHEALTH.ctx.js; NIACL.mult.js method).
//   Primary P/B on book INCLUDING unrealised gains (net worth incl. FVC, the basis of HSIE's 0.8x Mar-28 ABV; GICRE.patch.js):
//     price / next full fiscal year's book per share (actuals from the patched model, then our forecasts with FVCA held at Jun-26)
//     at the house points (forwardMedianPb dates: every 5th weekly close) from 1-Apr-2021 to 30-Sep-2026, on exact book (the house
//     series rounds to 0.1x). Book does not collapse, so no trough test.
//   P/B move: each peer's trailing P/B at the 30-Sep-2026 close vs its own median over the SAME window (Screener weekly closes and
//     exact "Book value" series), NIACL.mult.js pbRow. Non-life names usable over the window: ICICIGI, NIACL (GICRE excludes itself;
//     STARHEALTH listed Dec-2021, GODIGIT May-2024, NIVABUPA Nov-2024: too recent). Two names, so the thin-peer rule widens to the
//     listed life insurers on P/B (HDFCLIFE, SBILIFE, ICICILIFE), exactly as NIACL did; LICI (listed May-2022) a sensitivity row.
//   P/E (cross-check): own forward P/E on STANDALONE EPS (forwardSeries reads Screener's consolidated EPS, so we rebuild it here)
//     with the trough rule, x the P/E move of ICICIGI and SBILIFE (STARHEALTH's usable P/E set without GICRE; NIACL and the other life
//     insurers fail the 100x test).
//   Book EXCLUDING unrealised gains (company-reported net worth; NIACL's primary basis): sensitivity row, own median on that book.
const fs = require('fs');
const path = require('path');
const { forwardMedianPb } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GICRE.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'GICRE', 'research', 'company.json'), 'utf8'));
const SA = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'GICRE', 'research', 'screener-standalone.json'), 'utf8'));
const ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', SH = 175.44;
const SET = ['ICICIGI', 'NIACL', 'HDFCLIFE', 'SBILIFE', 'ICICILIFE'], NONLIFE = ['ICICIGI', 'NIACL'], PESET = ['ICICIGI', 'SBILIFE'];
const CLOSE_KEY = { ICICILIFE: 'ICICIPRULI' };
const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100, k = f => 1 + f / 100;
const half = x => Math.round(x * 2) / 2, p05 = x => Math.round(x * 20) / 20;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: medI(v), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const pxAt = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x > d) break; v = p; } return v; };

// ---- Own forward P/B on adjusted book (house points, exact book)
const FPB = forwardMedianPb('GICRE', M, { from: FROM });
const F = M.forecast.F, A = M.annual;
const BV = {}; A.labels.forEach((l, i) => { BV[2000 + +l.slice(2, 4)] = A.bvps[i]; }); F.years.forEach((y, i) => { BV[2000 + +y.slice(2, 4)] = F.bvps[i]; });
const pxAll = raw('GICRE').charts.price.Price.filter(([d]) => d <= ASOF);
const pts = FPB.series.map(([d]) => d);
const sPb = pts.map(d => [d, pxAt(pxAll, d) / BV[fyOf(d)]]), HPB = stat(sPb);
const sPb5 = sPb.filter(([d]) => d >= W5), HPB5 = stat(sPb5);
const byFy = Object.entries(sPb.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {})).map(([key, s]) => [key, stat(s).med, s.length, stat(s).min, stat(s).max]);
const bookT = (F.bvps[1] + F.bvps[2]) / 2, nowPb = closes.GICRE / bookT, nowPbFwd = closes.GICRE / F.bvps[1];
// Book excluding FVCA (company net worth): history from company.json, forecasts = our book less FVCA at Jun-26.
const BH = C.bookHistory.rows, fvJun = BH.at(-1).fvcaTotal;
const EX = {}; BH.filter(r => r.date.endsWith('-03-31')).forEach(r => { EX[+r.date.slice(0, 4)] = r.nwExFvca / SH; });
F.years.forEach((y, i) => { EX[2000 + +y.slice(2, 4)] = F.bvps[i] - fvJun / SH; });
const sEx = pts.map(d => [d, pxAt(pxAll, d) / EX[fyOf(d)]]), HEX = stat(sEx), exT = (EX[2028] + EX[2029]) / 2;

// ---- Peer P/B and P/E moves (exact book; Screener P/E series), NIACL.mult.js method
const pbRow = (s, from) => { const X = raw(s), bv = (X.charts.pb['Book value'] || []).filter(([, v]) => v > 0), px = X.charts.price.Price;
  const bvAt = d => pxAt(bv, d), v = px.filter(([d, p]) => d >= from && d <= ASOF && p).map(([d, p]) => p / bvAt(d)).filter(x => x > 0 && isFinite(x));
  const c = closes[CLOSE_KEY[s] || s], cur = c / bvAt(ASOF), med = medI(v); return { s, close: c, bv: bvAt(ASOF), cur, med, move: (cur / med - 1) * 100, n: v.length }; };
const peRow = (s, from) => { const X = raw(s), pe = (X.charts.pe?.['Price to Earning'] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0), med = medI(pe.map(x => x[1]));
  const cur = pxAt(pe, ASOF) * (closes[CLOSE_KEY[s] || s] / pxAt(X.charts.price.Price, ASOF)); return { s, cur, med, move: (cur / med - 1) * 100, max: Math.max(...pe.map(x => x[1])) }; };
const factor = (set, fn, from) => { const rows = set.map(s => fn(s, from)); return { rows, f: medI(rows.map(r => r.move)) }; };
const PB = factor(SET, pbRow, FROM), PBNL = factor(NONLIFE, pbRow, FROM), PB5 = factor(SET, pbRow, W5), PBLICI = factor([...SET, 'LICI'], pbRow, FROM);
const PBSTAR = factor([...SET, 'STARHEALTH'], pbRow, FROM), OWN = pbRow('GICRE', FROM);
const PE = factor(PESET, peRow, FROM);
// Regime-break window (re-rating from FY24: own P/B 0.27x in FY23 to 0.7-0.8x since): own median from 1-Apr-2023 x same-window move.
const POSTD = '2023-04-01', sPbPost = sPb.filter(([d]) => d >= POSTD), HPOST = stat(sPbPost), PBPOST = factor(SET, pbRow, POSTD);

// ---- Own forward P/E on standalone EPS (trough rule: forward EPS a loss or below half the highest EPS of the previous three years)
const EPS = {}; const pl = SA.tables['profit-loss']; pl.periods.forEach((p, i) => { if (/^Mar/.test(p)) EPS[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { EPS[2000 + +y.slice(2, 4)] = F.eps[i]; });
const trough = fy => { const e = EPS[fy], prev = Math.max(EPS[fy - 1], EPS[fy - 2], EPS[fy - 3]); return !(e > 0) || e < prev / 2; };
const sPeAll = pts.map(d => [d, pxAt(pxAll, d) / EPS[fyOf(d)], fyOf(d)]), troughFy = [...new Set(sPeAll.filter(x => trough(x[2])).map(x => x[2]))];
const sPe = sPeAll.filter(x => !trough(x[2])), HPE = stat(sPe);

const MULT = {
  pb: { raw: HPB.med * k(PB.f), base: p05(HPB.med * k(PB.f)), bull: p05(HPB.p75 * k(PB.f)), bear: p05(HPB.p25 * k(PB.f)) },
  pe: { raw: HPE.med * k(PE.f), base: half(HPE.med * k(PE.f)), bull: half(HPE.p75 * k(PE.f)), bear: half(HPE.p25 * k(PE.f)) },
};
const tpOf = (m, b = bookT) => Math.round(m * b / 5) * 5;
const SENS = [
  ['Base: own forward P/B (book incl. FVC) median since Apr-2021 x five insurers\' P/B move', HPB.med, PB.f, bookT],
  ['Non-life peers only (ICICIGI, NIACL): the set before the thin-peer widening', HPB.med, PBNL.f, bookT],
  ['Five-year window (from 30-Sep-2021), own median and peers', HPB5.med, PB5.f, bookT],
  ['Set plus LICI (listed May-2022; shorter window)', HPB.med, PBLICI.f, bookT],
  ['Set plus STARHEALTH (listed Dec-2021; shorter window)', HPB.med, PBSTAR.f, bookT],
  ['No sector move (not the rule)', HPB.med, 0, bookT],
  ['GIC Re\'s own move instead of the sector\'s (not the rule)', HPB.med, OWN.move, bookT],
  ['Book excluding unrealised gains (company net worth; NIACL\'s basis) x the same move', HEX.med, PB.f, exT],
  ['Regime-break flag: post-re-rating window from 1-Apr-2023, own median x same-window move (the value we would underwrite)', HPOST.med, PBPOST.f, bookT],
].map(([t, med, f, b]) => { const m = p05(med * k(f)); return { t, med, f, m, b, tp: tpOf(m, b) }; });

module.exports = { ASOF, FROM, W5, SET, NONLIFE, PESET, SH, M, F, FPB, sPb, HPB, HPB5, byFy, bookT, nowPb, nowPbFwd, EX, sEx, HEX, exT, fvJun, PB, PBNL, PB5, PBLICI, PBSTAR, OWN, PE, POSTD, HPOST, PBPOST, EPS, sPe, HPE, troughFy, MULT, SENS, tpOf, medI, pctl, stat, r1, r2, k, half, p05, fyOf, pxAt };
if (require.main === module) {
  console.log('HPB', JSON.stringify(HPB), 'HPB5', r2(HPB5.med), 'HEX', JSON.stringify(HEX), 'now Sep-28E', r2(nowPb), 'fwd', r2(nowPbFwd), 'bookT', r1(bookT), 'exT', r1(exT));
  console.log('byFy', JSON.stringify(byFy.map(x => [x[0], r2(x[1]), x[2], r2(x[3]), r2(x[4])])));
  for (const [n, P] of Object.entries({ PB, PBNL, PB5, PBLICI, PBSTAR, PE })) console.log(n, r2(P.f), P.rows.map(r => `${r.s} ${r2(r.cur)}/${r2(r.med)} ${r1(r.move)}%${r.max ? ' max' + r1(r.max) : ''}`).join(' | '));
  console.log('OWN', r2(OWN.cur), r2(OWN.med), r1(OWN.move), 'HPE', JSON.stringify(HPE), 'trough', troughFy, 'MULT', JSON.stringify(MULT));
  SENS.forEach(s => console.log(' ', r2(s.med), r1(s.f), '->', s.m, 'x', r1(s.b), '=', s.tp, s.t));
}
