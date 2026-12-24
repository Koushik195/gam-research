// Can Fin Homes: own one-year-forward P/B and P/E since Apr-2021 and the housing-finance P/B sector factor on exact book
// values (PLAYBOOK §4/§7b/§7c; NTPC.mult.js method). As of 30-Sep-2026.
//   Own P/B: price ÷ next full fiscal year's book per share (actual BVPS from the model, then our forecasts) at the house
//     points (valuation-blend forwardSeries dates: every 5th weekly close), NOT rounded to 0.1x. Book does not collapse,
//     so no trough years. No loss years, no share issues since 2015: no turnaround or share-issue adjustment.
//   Own P/E (cross-check): same points on forward EPS; FY26 EPS shown reported and before the two one-time Q4FY26 tax
//     items (₹46 cr DTA on standard assets + ₹13.5 cr refund; management's ₹1,027 cr ex-one-off PAT).
//   Sector factor: each HFC peer's trailing P/B at the 30-Sep-2026 NSE close (close ÷ Screener's exact "Book value" series
//     as then published) vs its own median over the window (weekly closes ÷ book then published). Screener's P/B chart is
//     rounded to 0.1x, so it is not used. Base = five-year window (from 30-Sep-2021) on the HFC names with five years of
//     history, excluding Can Fin itself: LICHSGFIN, PNBHOUSING, AAVAS, HOMEFIRST, APTUS. AADHARHFC (listed May-2024) and
//     BAJAJHFL (Sep-2024) have no five-year history: in the 12-month sensitivity row only. SAMMAANCAP (ex-Indiabulls Housing;
//     legacy-book losses, book cut ~39% in FY26) is distorted: sensitivity row only.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedianPb, forwardMedian } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', R12 = '2025-10-01', W3 = '2023-10-01';
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CANFINHOME.json'), 'utf8'));
const A = M.annual, F = M.forecast.F, SH = 13.3156;
const SET = ['LICHSGFIN', 'PNBHOUSING', 'AAVAS', 'HOMEFIRST', 'APTUS'];
const SET12 = [...SET, 'AADHARHFC', 'BAJAJHFL'];
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const pxAt = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x > d) break; if (p != null) v = p; } return v; };
const r2 = x => Math.round(x * 100) / 100, k = f => 1 + f / 100, p05 = x => Math.round(x * 20) / 20, half = x => Math.round(x * 2) / 2;

// ---- Book value and EPS by fiscal year (actuals, then base-case forecasts)
const BV = {}, EPS = {};
A.labels.forEach((l, i) => { BV[yr(l)] = A.netWorth[i] / SH; EPS[yr(l)] = A.eps[i]; });
F.years.forEach((y, i) => { BV[yr(y)] = F.bvps[i]; EPS[yr(y)] = F.eps[i]; });
const ONEOFF26 = (46 + 13.5) / SH; // ₹ per share, Q4FY26 call
const EPSX = { ...EPS, 2026: EPS[2026] - ONEOFF26 };

// ---- Own forward P/B and P/E at the house points (exact)
const S = raw('CANFINHOME'), pts = forwardSeries('CANFINHOME', M, 'bvps').map(x => x[0]);
const pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF).concat([[ASOF, closes.CANFINHOME]]);
const ser = (from, num) => pts.filter(d => d >= from).map(d => [d, pxAt(pxAll, d) / num[fyOf(d)]]);
const sPb = ser(FROM, BV), HPB = stat(sPb), HPB12 = stat(ser(R12, BV)), HPB3 = stat(ser(W3, BV));
const sPe = ser(FROM, EPS), HPE = stat(sPe), sPeX = ser(FROM, EPSX), HPEX = stat(sPeX);
const FMPB = forwardMedianPb('CANFINHOME', M, { from: FROM }), FMPE = forwardMedian('CANFINHOME', M, { from: FROM });
const byFy = Object.entries(sPb.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {}))
  .map(([key, s]) => ({ fy: key, med: stat(s).med, min: stat(s).min, max: stat(s).max, n: s.length }));
const nowPb = closes.CANFINHOME / BV[2027], nowPbTrail = closes.CANFINHOME / BV[2026];

// ---- P/B sector factor on exact book values
const pbRow = (s, from) => { const X = raw(s), bv = (X.charts.pb['Book value'] || []).filter(([, v]) => v > 0), px = X.charts.price.Price;
  const bvAt = d => pxAt(bv, d), v = px.filter(([d, p]) => d >= from && d <= ASOF && p).map(([d, p]) => p / bvAt(d)).filter(x => x > 0 && isFinite(x));
  const cur = closes[s] / bvAt(ASOF), med = medI(v); return { s, bv: bvAt(ASOF), price: closes[s], cur, med, move: (cur / med - 1) * 100, n: v.length }; };
const factor = (set, from) => { const rows = set.map(s => pbRow(s, from)); return { rows, f: medI(rows.map(r => r.move)) }; };
const PB5 = factor(SET, W5), PB12 = factor(SET12, R12), PB3 = factor(SET, W3), PBS = factor([...SET, 'SAMMAANCAP'], W5), OWN5 = pbRow('CANFINHOME', W5);
// ---- P/E factor (cross-check only): Screener weekly P/E scaled to the 30-Sep close vs own five-year median, same five peers
const peRow = (s, from) => { const X = raw(s), pe = (X.charts.pe?.['Price to Earning'] || []), px = X.charts.price.Price, wk = pxAt(px, ASOF), cur = pxAt(pe, ASOF) * closes[s] / wk;
  const v = pe.filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); const med = medI(v); return { s, cur, med, move: (cur / med - 1) * 100, n: v.length }; };
const PE5 = { rows: SET.map(s => peRow(s, W5)) }; PE5.f = medI(PE5.rows.map(r => r.move));
const PB5X = { LICHSGFIN: factor(SET.filter(s => s !== 'LICHSGFIN'), W5).f, PNBHOUSING: factor(SET.filter(s => s !== 'PNBHOUSING'), W5).f };

// ---- Derived multiples: own median × five-year factor; P/B to 0.05x, P/E to a half-turn; bull/bear = p75/p25 × factor
const MULT = { pb: { raw: HPB.med * k(PB5.f), base: p05(HPB.med * k(PB5.f)), bull: p05(HPB.p75 * k(PB5.f)), bear: p05(HPB.p25 * k(PB5.f)) },
  pe: { raw: HPEX.med * k(PE5.f), base: half(HPEX.med * k(PE5.f)), bull: half(HPEX.p75 * k(PE5.f)), bear: half(HPEX.p25 * k(PE5.f)) } };
const SENS = [
  ['Base: own forward P/B median since Apr-2021 × HFC five-year P/B factor (five peers, exact book)', HPB.med, PB5.f],
  ['Last 12 months × seven HFCs\' same-window move (incl. AADHARHFC, BAJAJHFL)', HPB12.med, PB12.f],
  ['Last three years (from Oct-2023) × same-window move', HPB3.med, PB3.f],
  ['Five-year factor incl. SAMMAANCAP (distorted, not the rule)', HPB.med, PBS.f],
  ['Set without PNBHOUSING (biggest re-rating in the window)', HPB.med, PB5X.PNBHOUSING],
  ['Can Fin\'s own five-year move instead of the sector\'s (not the rule)', HPB.med, OWN5.move],
  ['No sector adjustment', HPB.med, 0],
].map(([k0, med, f]) => ({ k: k0, med, f, m: p05(med * k(f)) }));

module.exports = { ASOF, FROM, W5, R12, W3, SET, SET12, SH, BV, EPS, EPSX, ONEOFF26, sPb, HPB, HPB12, HPB3, sPe, HPE, sPeX, HPEX, FMPB, FMPE, byFy, nowPb, nowPbTrail,
  PB5, PB12, PB3, PBS, PB5X, PE5, OWN5, MULT, SENS, medI, stat, r2, k, p05, half, fyOf };
if (require.main === module) {
  console.log('HPB', JSON.stringify(HPB), 'engine', FMPB.median, '\nHPB12', r2(HPB12.med), 'HPB3', r2(HPB3.med), 'now fwd', r2(nowPb), 'trail', r2(nowPbTrail));
  console.log('HPE', JSON.stringify(HPE), '\nHPEX', JSON.stringify(HPEX), 'engine', FMPE.median, 'trough', JSON.stringify(FMPE.troughYears));
  console.log('byFy', byFy.map(b => `${b.fy} ${r2(b.med)} [${r2(b.min)}-${r2(b.max)}]`).join(' | '));
  for (const [n, P] of [['PB5', PB5], ['PB12', PB12], ['PB3', PB3], ['PBS', PBS]]) console.log(n, r2(P.f), P.rows.map(r => `${r.s} ${r2(r.cur)}/${r2(r.med)} ${r2(r.move)}% n${r.n}`).join(' | '));
  console.log('PE5', r2(PE5.f), PE5.rows.map(r => `${r.s} ${r2(r.cur)}/${r2(r.med)} ${r2(r.move)}%`).join(' | '));
  console.log('OWN5', r2(OWN5.cur), r2(OWN5.med), r2(OWN5.move), 'X', JSON.stringify(PB5X));
  console.log('MULT', JSON.stringify(MULT)); SENS.forEach(s => console.log(' ', r2(s.med), r2(s.f), '->', s.m, s.k));
}
