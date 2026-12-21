// ABREL: derivation of the target multiple. Follows the large-developer method note at the top of DLF.ctx.js (points 3-5)
// and the realty peer set at the top of EMBDL.ctx.js. As of 30-Sep-2026.
//   STRUCTURAL BREAK: until 31-Mar-2025 this was Century Textiles and Industries, a pulp-and-paper and textile maker with a
//     property arm (FY23 revenue Rs3,832 cr, most of it paper). On 31-Mar-2025 the board signed the sale of Century Pulp and
//     Paper to ITC for Rs3,498 cr; from that date paper is a discontinued operation and the sale price was public. The sale
//     closed on 1-Aug-2026. Its multiples before April 2025 are those of a different company (PLAYBOOK 4 / 7c: own window from
//     a justified break date, paired with the peers' move over the same window). BREAK = 1-Apr-2025.
//     Why not the closing date (1-Aug-2026): two months of prices is no history; and the price was known from signing.
//     Why not earlier (textile closure FY24, new name 2024): paper was still most of revenue and profit.
//   Own multiple: one-year-forward P/B = price / the next full fiscal year's book value per share (owners' equity / 11.17 cr
//     shares; FY26 actual, then our forecasts, which include our estimate of the gain on the paper sale in FY27E), on EVERY
//     weekly close in the window plus the 30-Sep-2026 close (a short window: the house every-5th-week points would leave 16
//     points; HYUNDAI / EMBDL precedent). The house-points median is a sensitivity row.
//   Sector factor: all eight names of the realty set (ABREL is not in it): each peer's P/B at the 30-Sep-2026 close vs its
//     own median over the SAME window, exact book (exchange close / Screener's "Book value" series then published).
//   Base = own median x (1 + factor), to 0.05x. Bull / bear = 75th / 25th percentile x the same factor. No blend, no uplift.
//   No share issue inside the window (111,695,680 shares throughout), so no share-issue-neutral series is needed.
//   Sensitivity rows: since-Apr-2021 window (the rule without the break) x five-year factor; set without GODREJPROP and
//     BRIGADE; set without PHOENIXLTD; no sector factor; last twelve months; forward book without the paper gain.
const fs = require('fs');
const path = require('path');
const { forwardSeries } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ABREL.json'), 'utf8'));
const ASJ = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'ABREL', 'research', 'assumptions.json'), 'utf8'));
const ASOF = '2026-09-30', BREAK = '2025-04-01', FROM21 = '2021-04-01', W5 = '2021-09-30', L12 = '2025-10-01';
const SET = ['DLF', 'LODHA', 'GODREJPROP', 'PRESTIGE', 'OBEROIRLTY', 'PHOENIXLTD', 'BRIGADE', 'SOBHA'];
const A = M.annual, F = M.forecast.F, SH = 11.169568;
const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100, k = f => 1 + f / 100, p05 = x => Math.round(x * 20) / 20;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: medI(v), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const pxAt = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x > d) break; if (p != null) v = +p; } return v; };

// ---- Book value per share by fiscal year: actual net worth / shares in issue, then base-case forecasts
const BV = {};
A.labels.forEach((l, i) => { BV[yr(l)] = A.netWorth[i] / SH; });
F.years.forEach((y, i) => { BV[yr(y)] = F.bvps[i]; });
// The same without the paper-sale gain (after our tax estimate) in FY27E onward: a sensitivity
const OB = ASJ.oiBuild, gainPs = OB.paperGain[0] * (1 - OB.gainTaxRate / 100) / F.shares;
const BVX = Object.fromEntries(Object.entries(BV).map(([y, v]) => [y, +y >= 2027 ? v - gainPs : v]));

// ---- Own forward P/B: every weekly close in the window plus the as-of close
const S = raw('ABREL'), price = closes.ABREL;
const pxAll = S.charts.price.Price.filter(([d, p]) => d < ASOF && p != null).map(([d, p]) => [d, +p]).concat([[ASOF, price]]);
const ser = (from, to = '9999', bv = BV, dates = pxAll.map(x => x[0])) => dates.filter(d => d >= from && d < to).map(d => [d, pxAt(pxAll, d) / bv[fyOf(d)]]);
const sPb = ser(BREAK), HPB = stat(sPb), HPB_L12 = stat(ser(L12)), HPB_21 = stat(ser(FROM21)), HPB_PRE = stat(ser(FROM21, BREAK)), HPB_X = stat(ser(BREAK, '9999', BVX));
const pts = forwardSeries('ABREL', M, 'bvps').map(x => x[0]), HPB_HOUSE = stat(ser(BREAK, '9999', BV, pts)), HPB_21H = stat(ser(FROM21, '9999', BV, pts));
const byFy = Object.entries(ser(FROM21).reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {})).map(([key, s]) => { const t = stat(s); return [key, t.med, t.n, t.min, t.max]; });
const nowFwd = price / BV[fyOf(ASOF)], nowTrail = price / BV[2026], bvSep28 = (BV[2028] + BV[2029]) / 2;

// ---- Realty P/B factor on exact book values (eight peers)
const pbRow = (s, from) => { const X = raw(s), bv = (X.charts.pb['Book value'] || []).filter(([, v]) => v > 0), px = X.charts.price.Price;
  const bvAt = d => pxAt(bv, d), v = px.filter(([d, p]) => d >= from && d <= ASOF && p).map(([d, p]) => p / bvAt(d)).filter(x => x > 0 && isFinite(x));
  const cur = closes[s] / bvAt(ASOF), med = medI(v); return { s, name: X.name, px: closes[s], bv: bvAt(ASOF), cur, med, move: (cur / med - 1) * 100, n: v.length }; };
const pbFactor = (from, set = SET) => { const rows = set.map(s => pbRow(s, from)); return { rows, f: medI(rows.map(r => r.move)) }; };
const PBW = pbFactor(BREAK), PB5 = pbFactor(W5), PBL12 = pbFactor(L12);
const PBW_EX2 = pbFactor(BREAK, SET.filter(s => s !== 'GODREJPROP' && s !== 'BRIGADE')), PBW_EXPHX = pbFactor(BREAK, SET.filter(s => s !== 'PHOENIXLTD'));

// ---- Derived multiple
const MULT = { base: p05(HPB.med * k(PBW.f)), bull: p05(HPB.p75 * k(PBW.f)), bear: p05(HPB.p25 * k(PBW.f)), raw: HPB.med * k(PBW.f) };
const SENS = [
  ['**Base: own forward P/B median since 1-Apr-2025 × realty peers\' move over the same window (eight peers)**', HPB.med, PBW.f, 'The rule for a structural break'],
  ['Rule as written, without the break: own median since Apr-2021 × peers\' five-year move', HPB_21.med, PB5.f, '**Structural-break flag.** Four of these five and a half years price a paper and textile company'],
  ['Peers without Godrej Properties and Brigade', HPB.med, PBW_EX2.f, 'Sub-set; no hand-picking in the base'],
  ['Peers without Phoenix Mills (a mall owner)', HPB.med, PBW_EXPHX.f, 'Sub-set'],
  ['No sector adjustment', HPB.med, 0, 'Not the rule'],
  ['Last twelve months only × peers\' same-window move', HPB_L12.med, PBL12.f, 'Shows where the market is now'],
  ['House points (every fifth weekly close) instead of every weekly close', HPB_HOUSE.med, PBW.f, `Check on the sampling: ${HPB_HOUSE.n} points instead of ${HPB.n}`],
  ['Forward book without our estimate of the paper-sale gain (multiple and book both restated)', HPB_X.med, PBW.f, 'If the market never counted the gain, the multiple is higher and the book lower: the two nearly cancel', (BV[2028] + BV[2029]) / 2 - gainPs],
].map(([name, med, f, why, bv]) => ({ name, med, f, m: p05(med * k(f)), why, bv: bv || null }));

module.exports = { ASOF, BREAK, FROM21, W5, L12, SET, SH, M, ASJ, BV, BVX, gainPs, sPb, HPB, HPB_L12, HPB_21, HPB_PRE, HPB_X, HPB_HOUSE, HPB_21H, byFy, nowFwd, nowTrail, bvSep28, PBW, PB5, PBL12, PBW_EX2, PBW_EXPHX,
  MULT, SENS, medI, pctl, stat, r1, r2, k, p05, fyOf, pxAt, pxAll, closes, raw, price, ser };
if (require.main === module) {
  const j = o => JSON.stringify(o, (q, v) => (typeof v === 'number' ? r2(v) : v));
  console.log('HPB', j(HPB), '| L12', r2(HPB_L12.med), '| since 2021', r2(HPB_21.med), HPB_21.n, '| pre-break', r2(HPB_PRE.med), '| house', r2(HPB_HOUSE.med), HPB_HOUSE.n, '| ex-gain', r2(HPB_X.med), 'gain/sh', r1(gainPs));
  console.log('byFy', byFy.map(x => `${x[0]} ${r2(x[1])} (${x[2]}; ${r2(x[3])}-${r2(x[4])})`).join(' | '), '| now fwd', r2(nowFwd), 'trail', r2(nowTrail), 'BV', j(BV));
  console.log('PBW', r2(PBW.f), PBW.rows.map(r => `${r.s} ${r2(r.cur)}/${r2(r.med)} ${r1(r.move)}`).join(' | '));
  console.log('PB5', r2(PB5.f), PB5.rows.map(r => `${r.s} ${r1(r.move)}`).join(' | '), '| L12', r2(PBL12.f), 'ex2', r2(PBW_EX2.f), 'exPHX', r2(PBW_EXPHX.f));
  console.log('MULT', j(MULT), 'x Sep-28E book', r1(bvSep28), '=', r1(MULT.base * bvSep28), 'vs price', price);
  SENS.forEach(s => console.log(' ', r2(s.med), r2(s.f), '->', s.m, 'tp', Math.round(s.m * (s.bv || bvSep28) / 5) * 5, s.name));
}
