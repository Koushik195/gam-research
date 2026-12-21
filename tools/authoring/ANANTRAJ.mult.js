// ANANTRAJ: derivation of the target multiple. Follows the large-developer method note at the top of DLF.ctx.js (points 3-5)
// and the realty set at the top of EMBDL.ctx.js. As of 30-Sep-2026. Code shape: GODREJPROP.mult.js / PRESTIGE.mult.js.
//   Own multiple: one-year-forward P/B = price / the next full fiscal year's book value per share (owners' equity; actuals from
//     the model, then our base-case forecasts), exact, at the house points (every 5th weekly close, valuation-blend forwardSeries).
//   WINDOW = from 1-Apr-2023 (TURNAROUND RULE, 24-Nov and 14-Dec decisions), not 1-Apr-2021. EPS was Rs0.36 in FY21 (a return
//     on equity of 0.4%: near zero), Rs1.86 in FY22 (2%) and Rs4.73 in FY23, the first full recovery year (profit above any year
//     since the 2020 demerger of TARC; ZENTEC precedent: Rs0.39 / Rs0.25 then Rs5.4, window from 1-Apr-2023). The stock traded
//     below book until late 2022 because the assets earned almost nothing. The window starts on the 1 April after the first full
//     recovery year and is paired with the peers' move over the SAME window. The since-Apr-2021 rule as written x the five-year
//     factor is the first flagged sensitivity row. (If GAM Research reads Rs0.36 as low-but-normal, that row is the base.)
//   SHARE ISSUES above book inside the window (brief of 17-Dec, GODREJPROP method): for every point BEFORE an issue the money
//     raised is added to the market value (price x shares then in issue) and, where the forward book is still pre-issue, to the
//     book as well, so every point is on the capital base of the book we multiply. Four issues: QIP Jan-2024 (Rs500 cr at Rs296),
//     preferential Mar-2024 (Rs25 cr at Rs277), promoter warrants Mar-2025 (Rs100 cr at Rs730), QIP Oct-2025 (Rs1,100 cr at
//     Rs662). The unadjusted series is a flagged row. The FY23 issue (about 2.9 cr shares) is before the window and was priced
//     near book; it is not adjusted in the since-2021 row.
//   Sector factor: all eight realty names (Anant Raj is not in the set): each peer's P/B at the 30-Sep-2026 close vs its own
//     median over the window on weekly closes, exact book; median of the moves.
//   Base = own median x (1 + same-window factor), to 0.05x. Bull / bear = 75th / 25th percentile x the same factor.
const fs = require('fs');
const path = require('path');
const { forwardSeries } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ANANTRAJ.json'), 'utf8'));
const CJ = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'ANANTRAJ', 'research', 'company.json'), 'utf8'));
const ASOF = '2026-09-30', FROM = '2023-04-01', FROM21 = '2021-04-01', FROM22 = '2022-04-01', W5 = '2021-09-30', L12 = '2025-10-01';
const SET = ['DLF', 'LODHA', 'GODREJPROP', 'PRESTIGE', 'OBEROIRLTY', 'PHOENIXLTD', 'BRIGADE', 'SOBHA'];
const ISS = CJ.shareIssues.map(x => ({ d: x.date, cr: x.amount, sh: x.shares, px: x.price, type: x.type })), SH = CJ.shares.crore;
const A = M.annual, F = M.forecast.F, price = M.price.last;
const k = f => 1 + f / 100, p05 = x => Math.round(x * 20) / 20;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1); // the next full fiscal year's March
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const pxAt = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x > d) break; if (p != null) v = +p; } return v; };

// ---- Book value by fiscal year: actuals from the model, then our forecasts (per share and Rs crore)
const BV = {}, NW = {}, EPS = {};
A.labels.forEach((l, i) => { BV[yr(l)] = A.bvps[i]; NW[yr(l)] = A.netWorth[i]; EPS[yr(l)] = A.eps[i]; });
F.years.forEach((y, i) => { BV[yr(y)] = F.bvps[i]; NW[yr(y)] = F.netWorth[i]; EPS[yr(y)] = F.eps[i]; });

// ---- Own forward P/B: the unadjusted series and the share-issue-neutral series
const S = raw('ANANTRAJ'), pts = forwardSeries('ANANTRAJ', M, 'bvps').map(x => x[0]);
const pxAll = S.charts.price.Price.filter(([d, v]) => d <= ASOF && v != null).map(([d, v]) => [d, +v]);
const pbAt = d => pxAt(pxAll, d) / BV[fyOf(d)];
const pbNeutral = d => { const later = ISS.filter(x => x.d > d); if (!later.length) return pbAt(d);
  const fyEnd = `${fyOf(d)}-03-31`, shThen = SH - later.reduce((s, x) => s + x.sh, 0), add = later.reduce((s, x) => s + x.cr, 0), addBook = later.filter(x => x.d > fyEnd).reduce((s, x) => s + x.cr, 0);
  return (pxAt(pxAll, d) * shThen + add) / (NW[fyOf(d)] + addBook); };
const ser = (fn, dates, from, to = ASOF) => dates.filter(d => d >= from && d <= to).map(d => [d, fn(d)]);
const sNeu = ser(pbNeutral, pts, FROM), HPB = stat(sNeu), sRaw = ser(pbAt, pts, FROM), HPB_RAW = stat(sRaw);
const HPB21 = stat(ser(pbNeutral, pts, FROM21)), HPB21_RAW = stat(ser(pbAt, pts, FROM21)), HPB22 = stat(ser(pbNeutral, pts, FROM22)), HPB_PRE = stat(ser(pbAt, pts, FROM21, '2023-03-31')), HPB_L12 = stat(ser(pbNeutral, pts, L12));
const wk = pxAll.map(x => x[0]).filter(d => d >= FROM), HPB_WK = stat(ser(pbNeutral, wk, FROM).concat([[ASOF, price / BV[fyOf(ASOF)]]]));
const sAll21 = ser(pbNeutral, pts, FROM21);
const byFy = Object.entries(sAll21.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {})).map(([key, s]) => { const t = stat(s), u = stat(s.map(([d]) => [d, pbAt(d)])), fy = 2000 + +key.slice(2); return [key, t.med, t.n, t.min, t.max, u.med, BV[fy + 1], EPS[fy]]; });
const pbNowFwd = price / BV[fyOf(ASOF)], pbTrail = price / A.bvps[A.bvps.length - 1];

// ---- Realty peers: P/B at the as-of close vs own median over a window, exact book (all eight; Anant Raj is outside the set)
const peerRow = (s, from) => { const X = raw(s), B = (X.charts.pb['Book value'] || []).filter(([, v]) => v > 0), P = X.charts.price.Price, bvAt = d => pxAt(B, d);
  const sr = P.filter(([d, v]) => d >= from && d <= ASOF && v != null).map(([d, v]) => +v / bvAt(d)).filter(x => isFinite(x) && x > 0);
  const c = closes[s] / bvAt(ASOF), m = medI(sr); return { s, name: X.name, px: closes[s], bv: bvAt(ASOF), pb: c, med: m, move: (c / m - 1) * 100, n: sr.length }; };
const fac = (from, drop = []) => { const rows = SET.filter(s => !drop.includes(s)).map(s => peerRow(s, from)); return { rows, f: medI(rows.map(r => r.move)) }; };
const PBW = fac(FROM), PB5 = fac(W5), PB21 = fac(FROM21), PB22 = fac(FROM22), PB12 = fac(L12), PBWxPhx = fac(FROM, ['PHOENIXLTD']), PBWx2 = fac(FROM, ['GODREJPROP', 'BRIGADE']);
const OWNPB = peerRow('ANANTRAJ', FROM);

// ---- Derived multiples and sensitivity rows (m = multiple on Sep-28E book)
const mk = (h, f) => ({ raw: h.med * k(f), base: p05(h.med * k(f)), bull: p05(h.p75 * k(f)), bear: p05(h.p25 * k(f)) });
const MULT = mk(HPB, PBW.f), MULT_RULE = mk(HPB21, PB5.f);
const bvSep28 = (F.bvps[1] + F.bvps[2]) / 2;
const sg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`, x2 = v => v.toFixed(2);
const SENS = [
  { name: `The rule as written: own median since 1-Apr-2021 (${x2(HPB21.med)}x, share-issue-neutral) × realty five-year move (${sg(PB5.f)})`, med: HPB21.med, f: PB5.f, flag: 'window', why: '**Turnaround flag.** Includes FY22-FY23, when the company earned 0-2% on equity and traded at or below book' },
  { name: `Window from 1-Apr-2022 (${x2(HPB22.med)}x) × peers' same-window move (${sg(PB22.f)})`, med: HPB22.med, f: PB22.f, flag: 'window', why: 'If FY22 (EPS ₹1.86) is read as the first recovery year' },
  { name: `Own series without the share-issue adjustment (${x2(HPB_RAW.med)}x) × same-window move`, med: HPB_RAW.med, f: PBW.f, flag: 'qip', why: 'Price over forward book as printed; points before each issue sit on a different capital base' },
  { name: `Last twelve months only (${x2(HPB_L12.med)}x) × peers' same-window move (${sg(PB12.f)})`, med: HPB_L12.med, f: PB12.f, why: 'Not the rule; where the market is now' },
  { name: `Same-window move without Godrej Properties and Brigade (${sg(PBWx2.f)})`, med: HPB.med, f: PBWx2.f, why: 'Sub-set; no hand-picking in the base' },
  { name: `Same-window move without Phoenix Mills, a mall owner (${sg(PBWxPhx.f)})`, med: HPB.med, f: PBWxPhx.f, why: 'Sub-set' },
  { name: `Realty five-year move instead of the same-window move (${sg(PB5.f)})`, med: HPB.med, f: PB5.f, why: 'Window mismatch; shown because the other developer reports use it' },
  { name: `No sector factor (own median ${x2(HPB.med)}x alone)`, med: HPB.med, f: 0, why: 'Not the rule' },
  { name: `Every weekly close instead of the house points (${x2(HPB_WK.med)}x)`, med: HPB_WK.med, f: PBW.f, why: 'Check on the sampling' },
].map(s => ({ ...s, m: p05(s.med * k(s.f)) }));
SENS.push({ name: `Forward P/B at the 30-Sep-2026 price (${x2(pbNowFwd)}x on March 2028 book): no change in multiple`, med: price / bvSep28, f: 0, m: price / bvSep28, exact: true, why: 'What the price already pays, on Sep-28E book' });

module.exports = { M, ASOF, FROM, FROM21, FROM22, W5, L12, SET, ISS, SH, k, p05, medI, pctl, stat, fyOf, BV, NW, EPS, sNeu, sRaw, sAll21, HPB, HPB_RAW, HPB21, HPB21_RAW, HPB22, HPB_PRE, HPB_L12, HPB_WK, byFy, pbNowFwd, pbTrail,
  PBW, PB5, PB21, PB22, PB12, PBWxPhx, PBWx2, OWNPB, MULT, MULT_RULE, bvSep28, SENS, peerRow, closes, pbAt, pbNeutral, pxAll, pts, sg };
if (require.main === module) {
  const j = h => JSON.stringify(h, (q, v) => (typeof v === 'number' ? +v.toFixed(2) : v));
  console.log('own neutral from Apr-23', j(HPB), '| raw', j(HPB_RAW), '| since-21 neutral', j(HPB21), 'raw', x2(HPB21_RAW.med), '| from Apr-22', x2(HPB22.med), '| pre-Apr-23', j(HPB_PRE), '| L12', x2(HPB_L12.med), '| wk', x2(HPB_WK.med), HPB_WK.n);
  byFy.forEach(r => console.log(' ', r[0], 'neutral', x2(r[1]), r[2], x2(r[3]), x2(r[4]), 'raw', x2(r[5]), 'fwd bv', x2(r[6]), 'eps', r[7]));
  PBW.rows.forEach((r, i) => console.log(r.s.padEnd(11), 'bv', x2(r.bv), 'pb', x2(r.pb), 'med(Apr-23)', x2(r.med), r.move.toFixed(1), '| 5y', PB5.rows[i].move.toFixed(1), '| Apr-21', PB21.rows[i].move.toFixed(1), '| Apr-22', PB22.rows[i].move.toFixed(1), '| L12', PB12.rows[i].move.toFixed(1)));
  console.log('factor same-window', x2(PBW.f), '5y', x2(PB5.f), 'Apr-21', x2(PB21.f), 'Apr-22', x2(PB22.f), 'L12', x2(PB12.f), 'exPhx', x2(PBWxPhx.f), 'ex2', x2(PBWx2.f), '| own trailing', x2(OWNPB.pb), 'med', x2(OWNPB.med), OWNPB.move.toFixed(1));
  console.log('MULT', j(MULT), 'RULE', j(MULT_RULE), 'bvSep28', x2(bvSep28), 'now fwd', x2(pbNowFwd), 'trail', x2(pbTrail));
  SENS.forEach(s => console.log(' ', x2(s.m), Math.round(s.m * bvSep28 / 5) * 5, s.name));
}
