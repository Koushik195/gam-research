// GODREJPROP: derivation of the target multiple. Follows the large-developer method note at the top of DLF.ctx.js (points 3-5)
// and the realty peer set at the top of EMBDL.ctx.js. As of 30-Sep-2026. Same code shape as LODHA.mult.js / DLF.mult.js.
//   Own multiple: one-year-forward P/B = price / the next full fiscal year's book value per share (owners' equity; actuals
//     from the model, then our base-case forecasts), exact, at the house points (every 5th weekly close, valuation-blend
//     forwardSeries), from 1-Apr-2021. Book never collapses, so there is no trough test.
//   Sector factor: realty set excluding GODREJPROP (DLF, LODHA, PRESTIGE, OBEROIRLTY, PHOENIXLTD, BRIGADE, SOBHA): each peer's
//     P/B at the 30-Sep-2026 close vs its own median since 30-Sep-2021 on weekly closes, exact book; median of the moves.
//   Base = own median x (1 + factor), to 0.05x. Bull / bear = 75th / 25th percentile x the same factor. No blend, no uplift.
//   THE SHARE ISSUE (Dec-2024 QIP: 2,31,21,387 shares for Rs6,000 cr at about Rs2,595, i.e. about 7 times the book value per
//     share then): new money enters book at 1.0x, so P/B falls even if the market values the existing business exactly as
//     before. In the rule series, points before Apr-2023 divide a pre-issue price by a pre-issue book (consistent, but a
//     richer mix than today's), and points from Apr-2023 to Nov-2024 divide a pre-issue price by the post-issue Mar-2025 book
//     (understated). HOW WE HANDLE IT: the BASE is the QIP-neutral series: for every point before the
//     issue, Rs6,000 cr is added to the market value and, where the forward book is still pre-issue, to the book as well (the
//     cash is valued at 1.0x on both sides), so every point is on the capital base of the book we multiply. It is still the
//     stock's own forward P/B median since Apr-2021 on exact book. One-off precedent: KANSAINER (show both, say which and why).
//     Flagged rows: (a) the rule with no adjustment; (b) dilution separated: the unadjusted multiple on Sep-28E book less
//     Rs6,000 cr, plus Rs6,000 cr at 1.0x; (c) the window since the issue only x the peers' same-window move.
//   P/E is not a usable cross-check: reported profit is mostly other income and buy-out gains, and the house forward P/E
//     median is shown in the text only.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GODREJPROP.json'), 'utf8'));
const ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', QIP = '2024-12-01', L12 = '2025-10-01';
const QIP_CR = 6000, QIP_SH = 2.3121387, SH_PRE = 27.8041474, QIP_PX = QIP_CR / QIP_SH;
const SET = ['DLF', 'LODHA', 'PRESTIGE', 'OBEROIRLTY', 'PHOENIXLTD', 'BRIGADE', 'SOBHA'];
const A = M.annual, F = M.forecast.F, price = M.price.last, SH = F.shares;
const k = f => 1 + f / 100, p05 = x => Math.round(x * 20) / 20;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const pxAt = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x > d) break; if (p != null) v = +p; } return v; };

// ---- Book value by fiscal year (per share and Rs cr): actuals from the model, then our forecasts
const BV = {}, NW = {}, EPS = {};
A.labels.forEach((l, i) => { BV[yr(l)] = A.bvps[i]; NW[yr(l)] = A.netWorth[i]; EPS[yr(l)] = A.eps[i]; });
F.years.forEach((y, i) => { BV[yr(y)] = F.bvps[i]; NW[yr(y)] = F.netWorth[i]; EPS[yr(y)] = F.eps[i]; });

// ---- Own forward P/B: rule series, and the QIP-neutral series
const S = raw('GODREJPROP'), pts = forwardSeries('GODREJPROP', M, 'bvps').map(x => x[0]);
const pxAll = S.charts.price.Price.filter(([d, v]) => d <= ASOF && v != null).map(([d, v]) => [d, +v]);
const pbAt = d => pxAt(pxAll, d) / BV[fyOf(d)];
const pbNeutral = d => { if (d >= QIP) return pbAt(d); const fy = fyOf(d), mc = pxAt(pxAll, d) * SH_PRE + QIP_CR; return mc / (fy <= 2024 ? NW[fy] + QIP_CR : NW[fy]); };
const ser = (fn, dates, from, to = ASOF) => dates.filter(d => d >= from && d <= to).map(d => [d, fn(d)]);
const sPb = ser(pbAt, pts, FROM), HPB = stat(sPb), sNeu = ser(pbNeutral, pts, FROM), HPB_NEU = stat(sNeu);
const HPB_POST = stat(ser(pbAt, pts, QIP)), HPB_PRE = stat(ser(pbAt, pts, FROM, '2024-11-30')), HPB_L12 = stat(ser(pbAt, pts, L12));
const wk = pxAll.map(x => x[0]).filter(d => d >= FROM), HPB_WK = stat(ser(pbAt, wk, FROM).concat([[ASOF, price / BV[fyOf(ASOF)]]]));
const byFy = Object.entries(sPb.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {})).map(([key, s]) => { const t = stat(s), n = stat(s.map(([d]) => [d, pbNeutral(d)])); return [key, t.med, t.n, t.min, t.max, n.med, BV[2000 + +key.slice(2) + 1]]; });
const pbNowFwd = price / BV[fyOf(ASOF)], pbTrail = price / A.bvps[A.bvps.length - 1];
const FM = forwardMedian('GODREJPROP', M, { from: FROM });

// ---- Realty peers: P/B at the as-of close vs own median over a window, exact book
const peerRow = (s, from) => { const X = raw(s), B = X.charts.pb['Book value'], P = X.charts.price.Price;
  const bvAt = d => { let v = null; for (const [x, b] of B) { if (x > d) break; if (b != null) v = +b; } return v; };
  const sr = P.filter(([d, v]) => d >= from && d <= ASOF && v != null).map(([d, v]) => +v / bvAt(d)).filter(x => isFinite(x) && x > 0);
  const c = closes[s] / bvAt(ASOF), m = medI(sr); return { s, name: X.name, px: closes[s], bv: bvAt(ASOF), pb: c, med: m, move: (c / m - 1) * 100, n: sr.length }; };
const fac = (from, drop = []) => { const rows = SET.filter(s => !drop.includes(s)).map(s => peerRow(s, from)); return { rows, f: medI(rows.map(r => r.move)) }; };
const PB5 = fac(W5), PBF = fac(FROM), PBQ = fac(QIP), PB12 = fac(L12), PB5xPhx = fac(W5, ['PHOENIXLTD']), PB5xBrg = fac(W5, ['BRIGADE']);
const OWNPB = peerRow('GODREJPROP', W5);

// ---- Derived multiples and sensitivity rows (m = multiple on Sep-28E book; flag 'qip' = the share-issue rows)
// BASE = the QIP-neutral series (every point on today's capital base); the rule series as written is the first flagged row.
const mk = h => ({ raw: h.med * k(PB5.f), base: p05(h.med * k(PB5.f)), bull: p05(h.p75 * k(PB5.f)), bear: p05(h.p25 * k(PB5.f)) });
const MULT = mk(HPB_NEU), MULT_RULE = mk(HPB);
const bvSep28 = (F.bvps[1] + F.bvps[2]) / 2, nwSep28 = (F.netWorth[1] + F.netWorth[2]) / 2;
const mDil = (MULT_RULE.base * (nwSep28 - QIP_CR) + QIP_CR) / nwSep28;
const HPB_NEUWK = stat(ser(pbNeutral, wk, FROM).concat([[ASOF, price / BV[fyOf(ASOF)]]]));
const sg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SENS = [
  { k: `The rule with no adjustment for the share issue: own median (${HPB.med.toFixed(2)}x) × five-year factor`, m: MULT_RULE.base, flag: 'qip', why: 'Points before April 2023 are a pre-issue price on a pre-issue book: a richer mix than today\'s book' },
  { k: `Dilution separated: ${MULT_RULE.base.toFixed(2)}x on Sep-28E book less the ₹6,000 cr raised; the ₹6,000 cr at 1.0x`, m: mDil, exact: true, flag: 'qip', why: 'The unadjusted multiple applied only to the business that earned it' },
  { k: `Since the share issue only: own median from 1-Dec-2024 (${HPB_POST.med.toFixed(2)}x) × peers' same-window move (${sg(PBQ.f)})`, m: p05(HPB_POST.med * k(PBQ.f)), flag: 'qip', why: 'Regime-break flag: book rose by more than half in the issue' },
  { k: `Last twelve months: own median (${HPB_L12.med.toFixed(2)}x) × peers' same-window move (${sg(PB12.f)})`, m: p05(HPB_L12.med * k(PB12.f)), why: 'Not the rule; where the market is now' },
  { k: `Own median alone, no sector factor (${HPB_NEU.med.toFixed(2)}x)`, m: p05(HPB_NEU.med), why: 'Not the rule' },
  { k: `Peers' move over the own window (from 1-Apr-2021: ${sg(PBF.f)})`, m: p05(HPB_NEU.med * k(PBF.f)), why: 'Window check' },
  { k: `Realty set without Phoenix Mills (${sg(PB5xPhx.f)})`, m: p05(HPB_NEU.med * k(PB5xPhx.f)), why: 'Sub-set; no hand-picking in the base' },
  { k: `Realty set without Brigade, which also raised equity (${sg(PB5xBrg.f)})`, m: p05(HPB_NEU.med * k(PB5xBrg.f)), why: 'Sub-set' },
  { k: `All weekly closes instead of the house points (${HPB_NEUWK.med.toFixed(2)}x)`, m: p05(HPB_NEUWK.med * k(PB5.f)), why: 'Check on the sampling' },
  { k: `Forward P/B at the 30-Sep-2026 price (${pbNowFwd.toFixed(2)}x): no change in multiple`, m: pbNowFwd, exact: true, why: 'What the price already pays' },
];
module.exports = { M, ASOF, FROM, W5, QIP, L12, QIP_CR, QIP_SH, SH_PRE, QIP_PX, SET, k, p05, medI, pctl, stat, fyOf, BV, NW, EPS, sPb, sNeu, HPB, HPB_NEU, HPB_POST, HPB_PRE, HPB_L12, HPB_WK, byFy, pbNowFwd, pbTrail,
  FM, PB5, PBF, PBQ, PB12, PB5xPhx, PB5xBrg, OWNPB, MULT, MULT_RULE, mDil, HPB_NEUWK, SENS, peerRow, closes, pbAt, pbNeutral, pxAll, pts };
if (require.main === module) {
  const n2 = v => v.toFixed(2);
  console.log('own fwd P/B', JSON.stringify(HPB, (q, v) => (typeof v === 'number' ? +v.toFixed(2) : v)), 'neutral', n2(HPB_NEU.med), 'post', n2(HPB_POST.med), HPB_POST.n, 'pre', n2(HPB_PRE.med), 'L12', n2(HPB_L12.med), 'wk', n2(HPB_WK.med), 'now fwd', n2(pbNowFwd), 'trail', n2(pbTrail));
  byFy.forEach(r => console.log(' ', r[0], n2(r[1]), r[2], n2(r[3]), n2(r[4]), 'neutral', n2(r[5]), 'fwd bv', n2(r[6])));
  PB5.rows.forEach((r, i) => console.log(r.s.padEnd(11), 'bv', n2(r.bv), 'pb', n2(r.pb), '5y med', n2(r.med), r.move.toFixed(1), '| own-win', PBF.rows[i].move.toFixed(1), '| QIP', PBQ.rows[i].move.toFixed(1), '| L12', PB12.rows[i].move.toFixed(1)));
  console.log('GODREJPROP trailing', n2(OWNPB.pb), '5y med', n2(OWNPB.med), OWNPB.move.toFixed(1), 'QIP px', QIP_PX.toFixed(0));
  console.log('factor 5y', n2(PB5.f), 'own-win', n2(PBF.f), 'QIP', n2(PBQ.f), 'L12', n2(PB12.f), 'exPhx', n2(PB5xPhx.f), 'exBrg', n2(PB5xBrg.f));
  console.log('P/E', FM.median, FM.medianAll, FM.troughYears, 'MULT', JSON.stringify(MULT), 'RULE', JSON.stringify(MULT_RULE), 'neutral stats', JSON.stringify(HPB_NEU), 'bvSep28', n2(bvSep28));
  SENS.forEach(s => console.log(' ', n2(s.m), Math.round(s.m * bvSep28 / 5) * 5, s.k));
}
