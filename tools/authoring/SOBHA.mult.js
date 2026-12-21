// SOBHA: own one-year-forward P/B since Apr-2021 and the realty P/B factor on exact book (method: top of DLF.ctx.js; code
// shape of PRESTIGE.mult.js / GODREJPROP.mult.js).
//   Own series: price / the next full fiscal year's book value per share (owners' equity / shares; actuals, then our
//   base-case forecasts) at the house points (every 5th weekly close, valuation-blend forwardSeries), not rounded.
//   THE RIGHTS ISSUE (allotted 11-Jul-2024: 1,21,07,981 shares at Rs1,651 = Rs1,999 cr, about 6.4 times the book value per
//   share then and 80% of the book): new money enters book at 1.0x, so P/B falls even if the market values the existing
//   business exactly as before. BASE = the issue-neutral series (brief of 17-Dec; GODREJPROP precedent): for every point
//   before the allotment, Rs1,999 cr is added to the market value (price x the 9.4846 cr shares then in issue) and, where the
//   forward book is still pre-issue (dates before 1-Apr-2023, which use March 2023 or March 2024 book), to the book as well.
//   Every point is then on the capital base of the book we multiply. From the allotment date the plain ratio is already
//   neutral: the fully paid price x all 10.695 cr shares counts the uncalled half (paid by Dec-2024) as subscribed.
//   Flagged rows: (a) the rule with no adjustment; (b) Prestige's form (issue taken out of the forward book where that book
//   is post-issue, pre-issue points left as they are); (c) the window since the issue x peers' same-window move.
//   Book value does not collapse, so there is no trough test on P/B. The forward P/E trough years (house rule) are
//   computed here for the cross-check text only: P/E is not usable (reported EPS is a fraction of the profit in bookings).
//   Factor: each peer's trailing P/B at the 30-Sep-2026 close (exchange close / Screener's exact "Book value" series) vs
//   its own median over the window (weekly closes / book value then published); median of the moves. Peers: the realty
//   set of EMBDL.ctx.js without Sobha itself.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SOBHA.json'), 'utf8'));
const ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', RERATE = '2023-04-01', L12 = '2025-10-01';
const SET = ['DLF', 'LODHA', 'GODREJPROP', 'PRESTIGE', 'OBEROIRLTY', 'PHOENIXLTD', 'BRIGADE'];
const A = M.annual, F = M.forecast.F, SH = 10.6953834, RI = { date: '2024-07-11', amount: 1999.0, sharesBefore: 9.4845853, price: 1651 };
const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100, k = f => 1 + f / 100, p05 = x => Math.round(x * 20) / 20;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const pxAt = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x > d) break; if (p != null) v = +p; } return v; };

// ---- Book value by fiscal year (per share and Rs crore): actuals from the model, then base-case forecasts
const NW = {}, BV = {}, EPS = {};
A.labels.forEach((l, i) => { NW[yr(l)] = A.netWorth[i]; BV[yr(l)] = A.bvps[i]; EPS[yr(l)] = A.eps[i]; });
F.years.forEach((y, i) => { NW[yr(y)] = F.netWorth[i]; BV[yr(y)] = F.bvps[i]; EPS[yr(y)] = F.eps[i]; });

// ---- Own forward P/B: rule series (pbAt), issue-neutral series (pbNeutral, the base), Prestige's form (pbExBook)
const S = raw('SOBHA'), pts = forwardSeries('SOBHA', M, 'bvps').map(x => x[0]);
const pxAll = S.charts.price.Price.filter(([d, p]) => d <= ASOF && p != null).map(([d, p]) => [d, +p]);
const pbAt = d => pxAt(pxAll, d) / BV[fyOf(d)];
const pbNeutral = d => { if (d >= RI.date) return pbAt(d); const fy = fyOf(d), mc = pxAt(pxAll, d) * RI.sharesBefore + RI.amount; return mc / (fy <= 2024 ? NW[fy] + RI.amount : NW[fy]); };
const pbExBook = d => { const fy = fyOf(d); return d < RI.date && fy >= 2025 ? pxAt(pxAll, d) / ((NW[fy] - RI.amount) / RI.sharesBefore) : pbAt(d); };
const ser = (fn, dates, from, to = '9999') => dates.filter(d => d >= from && d < to).map(d => [d, fn(d)]);
const sPb = ser(pbNeutral, pts, FROM), HPB = stat(sPb), sRawPb = ser(pbAt, pts, FROM), HPB_RAW = stat(sRawPb), HPB_EXB = stat(ser(pbExBook, pts, FROM));
const HPB_RR = stat(ser(pbNeutral, pts, RERATE)), HPB_PRE = stat(ser(pbNeutral, pts, FROM, RERATE)), HPB_POST = stat(ser(pbAt, pts, RI.date)), HPB_L12 = stat(ser(pbAt, pts, L12));
const HPB_ALL = stat(ser(pbNeutral, pxAll.map(x => x[0]), FROM));
const byFy = Object.entries(sPb.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {})).map(([key, s]) => { const t = stat(s), u = stat(s.map(([d]) => [d, pbAt(d)])); return [key, t.med, t.n, t.min, t.max, u.med]; });
const nowFwd = closes.SOBHA / BV[fyOf(ASOF)], nowTrail = closes.SOBHA / BV[2026];
const FM = forwardMedian('SOBHA', M, { from: FROM });

// ---- Realty P/B factor on exact book values (seven peers; Sobha's own move shown, not used)
const pbRow = (s, from) => { const X = raw(s), bv = (X.charts.pb['Book value'] || []).filter(([, v]) => v > 0), px = X.charts.price.Price;
  const bvAt = d => pxAt(bv, d), v = px.filter(([d, p]) => d >= from && d <= ASOF && p).map(([d, p]) => p / bvAt(d)).filter(x => x > 0 && isFinite(x));
  const cur = closes[s] / bvAt(ASOF), med = medI(v); return { s, name: X.name, px: closes[s], bv: bvAt(ASOF), cur, med, move: (cur / med - 1) * 100, n: v.length }; };
const pbFactor = (from, set = SET) => { const rows = set.map(s => pbRow(s, from)); return { rows, f: medI(rows.map(r => r.move)) }; };
const PB5 = pbFactor(W5), PBRR = pbFactor(RERATE), PBPOST = pbFactor(RI.date), PBL12 = pbFactor(L12), OWNPB = pbRow('SOBHA', W5);
const PB5_EXPHX = pbFactor(W5, SET.filter(s => s !== 'PHOENIXLTD')), PB5_EX2 = pbFactor(W5, SET.filter(s => s !== 'GODREJPROP' && s !== 'BRIGADE'));

// ---- Derived multiple: own neutral median x five-year factor, to 0.05x; bull / bear = p75 / p25 x the same factor
const MULT = { base: p05(HPB.med * k(PB5.f)), bull: p05(HPB.p75 * k(PB5.f)), bear: p05(HPB.p25 * k(PB5.f)), raw: HPB.med * k(PB5.f) };
const SENS = [
  ['**Base: own forward P/B median since Apr-2021 (rights-issue-neutral) × realty five-year P/B move (seven peers)**', HPB.med, PB5.f, 'The rule, on a series that puts every date on today\'s capital base'],
  ['The rule as written: own series with no adjustment for the rights issue', HPB_RAW.med, PB5.f, '**Flag.** Before July 2024 the price is divided by a book that either leaves out the ₹1,999 cr raised later or includes it before it was raised'],
  ['Prestige\'s form of the adjustment (issue taken out of the forward book for FY24 dates only)', HPB_EXB.med, PB5.f, 'Leaves the FY22-FY23 points on the old, smaller book'],
  ['Window since the rights issue (11-Jul-2024) × peers\' move over the same window', HPB_POST.med, PBPOST.f, '**Flag.** No adjustment needed in this window; it is also the period after the stock re-rated'],
  ['Window from 1-Apr-2023 × peers\' move over the same window', HPB_RR.med, PBRR.f, '**Regime-break flag.** The multiple stepped up late in FY24, a year in which home sales rose 28%'],
  ['Last twelve months only × peers\' same-window move', HPB_L12.med, PBL12.f, 'Not the rule; shows where the market is now'],
  ['Peers without Godrej Properties and Brigade (the two largest falls)', HPB.med, PB5_EX2.f, 'Sub-set; no hand-picking in the base'],
  ['Peers without Phoenix Mills (a mall owner)', HPB.med, PB5_EXPHX.f, 'Sub-set'],
  ['Sobha\'s own five-year move instead of the peers\'', HPB.med, OWNPB.move, 'Not the rule (no blending in of the stock\'s own move)'],
  ['No sector adjustment', HPB.med, 0, 'Not the rule'],
  ['Every weekly close instead of the house points', HPB_ALL.med, PB5.f, 'Check on the sampling'],
].map(([name, med, f, why]) => ({ name, med, f, m: p05(med * k(f)), why }));

module.exports = { ASOF, FROM, W5, RERATE, L12, SET, SH, RI, M, BV, NW, EPS, FM, sPb, sRawPb, HPB, HPB_RR, HPB_PRE, HPB_POST, HPB_L12, HPB_RAW, HPB_EXB, HPB_ALL, byFy, nowFwd, nowTrail, PB5, PBRR, PBPOST, PBL12, PB5_EXPHX, PB5_EX2, OWNPB,
  MULT, SENS, medI, pctl, stat, r1, r2, k, p05, fyOf, pxAt, pxAll, closes, raw };
if (require.main === module) {
  console.log('HPB neutral', JSON.stringify(HPB, (q, v) => (typeof v === 'number' ? r2(v) : v)), 'RAW', r2(HPB_RAW.med), r2(HPB_RAW.p25), r2(HPB_RAW.p75), 'EXB', r2(HPB_EXB.med), 'ALL', r2(HPB_ALL.med), HPB_ALL.n, 'RR', r2(HPB_RR.med), HPB_RR.n, 'PRE', r2(HPB_PRE.med), 'POST', r2(HPB_POST.med), HPB_POST.n, 'L12', r2(HPB_L12.med));
  console.log('byFy', byFy.map(x => `${x[0]} ${r2(x[1])} raw ${r2(x[5])} (${x[2]}; ${r2(x[3])}-${r2(x[4])})`).join(' | '), '| now fwd', r2(nowFwd), 'trail', r2(nowTrail));
  console.log('PB5', r2(PB5.f), PB5.rows.map(r => `${r.s} ${r2(r.cur)}/${r2(r.med)} ${r1(r.move)}`).join(' | '));
  console.log('RR', r2(PBRR.f), 'POST', r2(PBPOST.f), 'L12', r2(PBL12.f), 'exPHX', r2(PB5_EXPHX.f), 'ex2', r2(PB5_EX2.f), 'OWN', r1(OWNPB.move), r2(OWNPB.cur), r2(OWNPB.med), 'MULT', JSON.stringify(MULT));
  console.log('P/E forwardMedian', JSON.stringify(FM, (q, v) => (typeof v === 'number' ? r2(v) : v)).slice(0, 400));
  SENS.forEach(s => console.log(' ', r2(s.med), r2(s.f), '->', s.m, s.name));
}
