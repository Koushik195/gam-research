// LIC Housing Finance: own one-year-forward P/B (exact, not Screener's 0.1x rounding) since Apr-2021, made
// share-issue-neutral for the Sep-2021 preferential allotment to LIC, the housing-finance set's P/B move on exact
// book (NTPC.mult.js method), sensitivities, and the derived multiples (PLAYBOOK §4, §7b, §7c). As of 30-Sep-2026.
//   Own P/B: price ÷ next full fiscal year's book per share (actuals from the model, then our forecasts) at the house
//     points (every 5th weekly close, valuation-blend forwardSeries dates). Book does not collapse: no trough years.
//   Issue-neutral (GODREJPROP/PRESTIGE method): before the allotment (8-Sep-2021) the forward book (Mar-2022) already
//     includes LIC's ₹2,335.51 cr, so market value = price × 50.47 cr shares + ₹2,335.51 cr, over FY22 book in ₹ cr.
//   HFC set factor: each peer's trailing P/B at the 30-Sep-2026 close (exchange close ÷ latest published book per share,
//     Screener's 'Book value' series) vs its median since 30-Sep-2021 (weekly close ÷ book then published).
const fs = require('fs');
const path = require('path');
const { forwardSeries } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LICHSGFIN.json'), 'utf8'));
const ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', ALLOT = '2021-09-08', R12 = '2025-10-01', POST = '2024-04-01';
const PREF = { sharesBefore: 50.47, cr: 2335.51, sharesAfter: 55.006 };
const SET = ['PNBHOUSING', 'CANFINHOME', 'AAVAS', 'HOMEFIRST', 'APTUS'];
const RECENT = ['AADHARHFC', 'BAJAJHFL']; // listed May-2024 / Sep-2024: no five-year median
const OUT = { SAMMAANCAP: 'loss years FY25-FY26 (legacy-book write-offs): book and P/B distorted' };
const LEND = ['BAJFINANCE', 'CHOLAFIN', 'SHRIRAMFIN', 'MUTHOOTFIN', 'SBICARD', 'MANAPPURAM', 'LTF', 'M&MFIN', 'POONAWALLA', 'ABCAPITAL'];
const A = M.annual, F = M.forecast.F;
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const r2 = x => Math.round(x * 100) / 100, r1 = x => Math.round(x * 10) / 10, p05 = x => Math.round(x * 20) / 20, half = x => Math.round(x * 2) / 2, k = f => 1 + f / 100;
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const pxAt = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x > d) break; v = p; } return v; };

// ---- Book per share and EPS by fiscal year (actuals, then base-case forecasts); FY book in ₹ cr for the neutral series
const BV = {}, EPS = {}, NW = {};
A.labels.forEach((l, i) => { BV[yr(l)] = A.bvps[i]; EPS[yr(l)] = A.eps[i]; NW[yr(l)] = A.netWorth[i]; });
F.years.forEach((y, i) => { BV[yr(y)] = F.bvps[i]; EPS[yr(y)] = F.eps[i]; NW[yr(y)] = F.netWorth[i]; });

// ---- Own forward P/B (exact) at the house points: as traded and share-issue-neutral
const S = raw('LICHSGFIN'), pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF);
const pts = forwardSeries('LICHSGFIN', M, 'eps').map(x => x[0]);
const pbAt = (d, neutral) => { const p = pxAt(pxAll, d), y = fyOf(d);
  return neutral && d < ALLOT && y === 2022 ? (p * PREF.sharesBefore + PREF.cr) / NW[y] : p / BV[y]; };
const ser = (from, neutral = true, to = ASOF) => pts.filter(d => d >= from && d <= to).map(d => [d, pbAt(d, neutral)]);
const sPb = ser(FROM), HPB = stat(sPb), HPB_RAW = stat(ser(FROM, false)), HPB12 = stat(ser(R12)), HPBpost = stat(ser(POST));
const nPre = sPb.filter(([d]) => d < ALLOT).length;
const peSer = from => pts.filter(d => d >= from).map(d => [d, pxAt(pxAll, d) / EPS[fyOf(d)]]);
const HPE = stat(peSer(FROM));
const pbLong = pts.filter(d => d >= '2016-04-01').map(d => [d, r2(pbAt(d, true))]);
const byFy = Object.entries(sPb.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {}))
  .map(([key, s]) => [key, stat(s).med, s.length]);

// ---- P/B factor on exact book (set excluding self); own move shown, not used
const pbRow = (s, from) => { const X = raw(s), bv = (X.charts.pb?.['Book value'] || []).filter(([, v]) => v > 0), px = X.charts.price.Price;
  const bvAt = d => pxAt(bv, d), v = px.filter(([d, p]) => d >= from && d <= ASOF && p && bvAt(d)).map(([d, p]) => p / bvAt(d)).filter(x => x > 0 && isFinite(x));
  const c = closes[s] ?? pxAt(px, ASOF), cur = c / bvAt(ASOF), med = medI(v);
  return { s, close: c, bv: bvAt(ASOF), cur, med, move: (cur / med - 1) * 100, n: v.length, first: (px.find(([d]) => d >= from) || [''])[0] }; };
const pbFactor = (set, from) => { const rows = set.map(s => pbRow(s, from)); return { rows, f: medI(rows.map(r => r.move)) }; };
const PB5 = pbFactor(SET, W5), OWN5 = pbRow('LICHSGFIN', W5);
const PB12 = pbFactor([...SET, ...RECENT], R12), PBpost = pbFactor(SET, POST);
const PB_ALL = pbFactor([...SET, 'SAMMAANCAP'], W5), PB_LEND = pbFactor(LEND, W5), RC = RECENT.map(s => pbRow(s, R12));

// ---- P/E factor (cross-check): Screener P/E at the close vs median since 30-Sep-2021 (HUDCO.ctx.js peer() method)
const peRow = s => { const X = raw(s), pe = X.charts.pe['Price to Earning'], wk = pxAt(X.charts.price.Price, ASOF), c = closes[s] ?? wk;
  const cur = pxAt(pe, ASOF) * c / wk, med = medI(pe.filter(([d, x]) => d >= W5 && d <= ASOF && x > 0).map(x => x[1])); return { s, cur, med, move: (cur / med - 1) * 100 }; };
const PE5 = { rows: SET.map(peRow) }; PE5.f = medI(PE5.rows.map(r => r.move)); const OWNPE = peRow('LICHSGFIN');

// ---- Derived multiples: issue-neutral own median × five-year HFC factor; bull/bear = p75/p25 × factor
const MULT = { base: p05(HPB.med * k(PB5.f)), bull: p05(HPB.p75 * k(PB5.f)), bear: p05(HPB.p25 * k(PB5.f)), raw: HPB.med * k(PB5.f) };
const PEM = { base: half(HPE.med * k(PE5.f)), bull: half(HPE.p75 * k(PE5.f)), bear: half(HPE.p25 * k(PE5.f)) };
const SENS = [
  ['Base: issue-neutral own forward P/B median since Apr-2021 × five-HFC P/B move (exact book)', HPB.med, PB5.f],
  ['Rule as written: as-traded own median (no issue adjustment) × same move — FLAG', HPB_RAW.med, PB5.f],
  ['Last 12 months (from 1-Oct-2025) × seven HFCs\' same-window move (incl. Aadhar, Bajaj Housing)', HPB12.med, PB12.f],
  ['Since Apr-2024 (after the FY24 earnings step-up) × same-window move', HPBpost.med, PBpost.f],
  ['Set incl. Sammaan Capital (loss-making; excluded)', HPB.med, PB_ALL.f],
  ['Ten diversified NBFCs (Team A lender set) instead of HFCs', HPB.med, PB_LEND.f],
  ['No sector adjustment', HPB.med, 0],
].map(([k0, med, f]) => ({ k: k0, med, f, m: p05(med * k(f)) }));

module.exports = { ASOF, FROM, W5, ALLOT, R12, POST, PREF, SET, RECENT, OUT, LEND, BV, EPS, NW, sPb, HPB, HPB_RAW, HPB12, HPBpost, nPre, HPE, pbLong, byFy,
  PE5, OWNPE, PB5, OWN5, PB12, PBpost, PB_ALL, PB_LEND, RC, MULT, PEM, SENS, medI, stat, r1, r2, p05, half, fyOf, pxAt, pxAll };
if (require.main === module) {
  console.log('HPB', JSON.stringify(HPB), 'raw', r2(HPB_RAW.med), '12m', r2(HPB12.med), 'post', r2(HPBpost.med), 'nPre', nPre, 'last', sPb.slice(-2).map(x => [x[0], r2(x[1])]));
  console.log('byFy', JSON.stringify(byFy.map(x => [x[0], r2(x[1]), x[2]])), 'HPE', JSON.stringify(HPE));
  console.log('PB5', r2(PB5.f), PB5.rows.map(r => [r.s, r2(r.cur), r2(r.med), r1(r.move), r.n]).join(' | '), '\nOWN', r2(OWN5.cur), r2(OWN5.med), r1(OWN5.move));
  console.log('PB12', r2(PB12.f), PB12.rows.map(r => [r.s, r1(r.move), r.n]).join(' | '), 'POST', r2(PBpost.f), 'ALL', r2(PB_ALL.f), 'LEND', r2(PB_LEND.f));
  console.log('MULT', JSON.stringify(MULT), 'PEM', JSON.stringify(PEM)); SENS.forEach(s => console.log(' ', r2(s.med), r2(s.f), '->', s.m, s.k));
}
