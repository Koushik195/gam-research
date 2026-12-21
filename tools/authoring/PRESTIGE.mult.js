// PRESTIGE: own one-year-forward P/B since Apr-2021 and the realty P/B factor on exact book (method: top of DLF.ctx.js;
// this file follows DLF.mult.js line for line except for the share-issue adjustment below).
//   Own series: price / the next full fiscal year's book value per share (owners' equity / shares; actuals, then our
//   base-case forecasts) at the house points (every 5th weekly close, valuation-blend forwardSeries), not rounded.
//   SHARE ISSUE (QIP, Sep-2024: 2.99 cr new shares at Rs1,674, Rs5,000 cr): the forward book for dates BEFORE the issue
//   would include money the company had not yet raised (dates from 1-Apr-2023 use March 2025 or March 2026 book). For
//   those dates we take the issue out: (owners' equity - Rs5,000 cr) / the 40.09 cr shares then in issue. That is the
//   book a holder could expect from retained profit alone. The series with no adjustment is a sensitivity row.
//   Book value does not collapse, so there is no trough test. No turnaround (EPS positive every year since FY21).
//   Factor: each peer's trailing P/B at the 30-Sep-2026 close (exchange close / Screener's exact "Book value" series) vs
//   its own median over the window (weekly closes / book value then published); median of the moves. Peers: the realty
//   set of EMBDL.ctx.js without Prestige itself.
const fs = require('fs');
const path = require('path');
const { forwardSeries } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PRESTIGE.json'), 'utf8'));
const ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', RERATE = '2023-04-01', L12 = '2025-10-01';
const SET = ['DLF', 'LODHA', 'GODREJPROP', 'OBEROIRLTY', 'PHOENIXLTD', 'BRIGADE', 'SOBHA'];
const A = M.annual, F = M.forecast.F, SH = 43.0730232, QIP = { date: '2024-09-05', amount: 5000, sharesBefore: 40.0861654 };
const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100, k = f => 1 + f / 100, p05 = x => Math.round(x * 20) / 20;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const pxAt = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x > d) break; if (p != null) v = +p; } return v; };

// ---- Book value per share by fiscal year: owners' equity / shares in issue at that year end, then base-case forecasts.
//      NW = owners' equity in Rs crore; BVX = the same before the QIP money, per pre-issue share (FY25 onwards).
const NW = {}, BV = {}, BVX = {};
A.labels.forEach((l, i) => { NW[yr(l)] = A.netWorth[i]; BV[yr(l)] = A.bvps[i]; });
F.years.forEach((y, i) => { NW[yr(y)] = F.netWorth[i]; BV[yr(y)] = F.bvps[i]; });
Object.keys(NW).forEach(y => { if (+y >= 2025) BVX[y] = (NW[y] - QIP.amount) / QIP.sharesBefore; });
const bookFor = (d, adj) => { const fy = fyOf(d); return adj && d < QIP.date && BVX[fy] ? BVX[fy] : BV[fy]; };

// ---- Own forward P/B at the house points (and on every weekly close, as a check)
const S = raw('PRESTIGE'), pts = forwardSeries('PRESTIGE', M, 'bvps').map(x => x[0]);
const pxAll = S.charts.price.Price.filter(([d, p]) => d <= ASOF && p != null).map(([d, p]) => [d, +p]);
const ser = (dates, from, to = '9999', adj = true) => dates.filter(d => d >= from && d < to).map(d => [d, pxAt(pxAll, d) / bookFor(d, adj)]);
const sPb = ser(pts, FROM), HPB = stat(sPb), HPB_RR = stat(ser(pts, RERATE)), HPB_PRE = stat(ser(pts, FROM, RERATE)), HPB_L12 = stat(ser(pts, L12));
const sRawPb = ser(pts, FROM, '9999', false), HPB_RAW = stat(sRawPb);
const sAll = ser(pxAll.map(x => x[0]), FROM), HPB_ALL = stat(sAll);
const byFy = Object.entries(sPb.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {})).map(([key, s]) => { const t = stat(s); return [key, t.med, t.n, t.min, t.max]; });
const nowFwd = closes.PRESTIGE / BV[fyOf(ASOF)], nowTrail = closes.PRESTIGE / BV[2026];

// ---- Realty P/B factor on exact book values (seven peers; Prestige's own move shown, not used)
const pbRow = (s, from) => { const X = raw(s), bv = (X.charts.pb['Book value'] || []).filter(([, v]) => v > 0), px = X.charts.price.Price;
  const bvAt = d => pxAt(bv, d), v = px.filter(([d, p]) => d >= from && d <= ASOF && p).map(([d, p]) => p / bvAt(d)).filter(x => x > 0 && isFinite(x));
  const cur = closes[s] / bvAt(ASOF), med = medI(v); return { s, name: X.name, px: closes[s], bv: bvAt(ASOF), cur, med, move: (cur / med - 1) * 100, n: v.length }; };
const pbFactor = (from, set = SET) => { const rows = set.map(s => pbRow(s, from)); return { rows, f: medI(rows.map(r => r.move)) }; };
const PB5 = pbFactor(W5), PBRR = pbFactor(RERATE), PBL12 = pbFactor(L12), OWNPB = pbRow('PRESTIGE', W5);
const PB5_EXPHX = pbFactor(W5, SET.filter(s => s !== 'PHOENIXLTD')), PB5_EX2 = pbFactor(W5, SET.filter(s => s !== 'GODREJPROP' && s !== 'BRIGADE'));

// ---- Derived multiple: own median x five-year factor, to 0.05x; bull / bear = p75 / p25 x the same factor
const MULT = { base: p05(HPB.med * k(PB5.f)), bull: p05(HPB.p75 * k(PB5.f)), bear: p05(HPB.p25 * k(PB5.f)), raw: HPB.med * k(PB5.f) };
const SENS = [
  ['**Base: own forward P/B median since Apr-2021 × realty five-year P/B move (seven peers)**', HPB.med, PB5.f, 'The rule'],
  ['Window from 1-Apr-2023 (after the re-rating) × peers\' move over the same window', HPB_RR.med, PBRR.f, '**Regime-break flag.** The stock has traded on a higher multiple since pre-sales rose 63% in FY24'],
  ['Last twelve months only × peers\' same-window move', HPB_L12.med, PBL12.f, 'Not the rule; shows where the market is now'],
  ['Own series without the share-issue adjustment', HPB_RAW.med, PB5.f, 'Forward book for dates before September 2024 then includes the ₹5,000 cr raised later'],
  ['Peers without Phoenix Mills (a mall owner)', HPB.med, PB5_EXPHX.f, 'Sub-set'],
  ['Peers without Godrej Properties and Brigade (the two largest falls)', HPB.med, PB5_EX2.f, 'Sub-set; no hand-picking in the base'],
  ['Prestige\'s own five-year move instead of the peers\'', HPB.med, OWNPB.move, 'Not the rule (no blending in of the stock\'s own move)'],
  ['No sector adjustment', HPB.med, 0, 'Not the rule'],
  ['Every weekly close instead of the house points', HPB_ALL.med, PB5.f, 'Check on the sampling'],
].map(([name, med, f, why]) => ({ name, med, f, m: p05(med * k(f)), why }));

module.exports = { ASOF, FROM, W5, RERATE, L12, SET, SH, QIP, M, BV, BVX, sPb, sRawPb, sAll, HPB, HPB_RR, HPB_PRE, HPB_L12, HPB_RAW, HPB_ALL, byFy, nowFwd, nowTrail, PB5, PBRR, PBL12, PB5_EXPHX, PB5_EX2, OWNPB,
  MULT, SENS, medI, pctl, stat, r1, r2, k, p05, fyOf, pxAt, pxAll, closes, raw };
if (require.main === module) {
  console.log('HPB', JSON.stringify(HPB, (q, v) => (typeof v === 'number' ? r2(v) : v)), 'RAW', r2(HPB_RAW.med), 'ALL', r2(HPB_ALL.med), HPB_ALL.n, 'RR', r2(HPB_RR.med), HPB_RR.n, 'PRE', r2(HPB_PRE.med), 'L12', r2(HPB_L12.med));
  console.log('byFy', byFy.map(x => `${x[0]} ${r2(x[1])} (${x[2]}; ${r2(x[3])}-${r2(x[4])})`).join(' | '), '| now fwd', r2(nowFwd), 'trail', r2(nowTrail));
  console.log('PB5', r2(PB5.f), PB5.rows.map(r => `${r.s} ${r2(r.cur)}/${r2(r.med)} ${r1(r.move)}`).join(' | '));
  console.log('RR', r2(PBRR.f), 'L12', r2(PBL12.f), 'exPHX', r2(PB5_EXPHX.f), 'ex2', r2(PB5_EX2.f), 'OWN', r1(OWNPB.move), 'MULT', JSON.stringify(MULT));
  SENS.forEach(s => console.log(' ', r2(s.med), r2(s.f), '->', s.m, s.name));
}
