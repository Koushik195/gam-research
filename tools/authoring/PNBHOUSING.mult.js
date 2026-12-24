// PNB Housing Finance: own one-year-forward P/B and P/E since Apr-2021 (share-issue-neutral for the May-2023 rights
// issue), the housing-finance P/B sector factor on exact book values, the regime-break windows and the derived multiples
// (PLAYBOOK §4, §7b, §7c; brief 17-Dec "share issues above book inside the window"; 1-Dec regime-break practice).
//   Forward P/B = price ÷ the next-but-one March book per share (house definition: Apr-Mar dates use the March book
//     two fiscal years out, e.g. Apr-2025..Mar-2026 → Mar-2027), at the house points (every 5th weekly close) plus the
//     as-of close. Book = consolidated net worth (actuals, then our forecasts) ÷ shares actually in issue, so it is NOT
//     Screener's per-share history (Screener restates pre-FY24 EPS/book for the bonus element of the rights issue).
//   Rights issue (₹2,493.76 cr at ₹275, 9.07 cr new shares; ex-rights in the week to 17-Mar-2023, our inference from the
//     price fall ₹503 → ₹421 vs a theoretical ex-rights price of ₹423; allotted by 4-May-2023): GODREJPROP / RBLBANK method.
//     For every point before the ex-date, market value = price × pre-issue shares + the proceeds; where the forward book is
//     still pre-issue (FY23), the proceeds are added to book as well. The new cash is valued at 1.0x on both sides.
//   P/B factor: each housing-finance peer's trailing P/B at the 30-Sep-2026 close (exchange close ÷ Screener's exact
//     'Book value' then published) vs its own median over the five years to the as-of date (not the 0.1x-rounded chart).
//     Set (brief, eighth batch): LICHSGFIN, CANFINHOME, AAVAS, HOMEFIRST, APTUS; AADHARHFC (listed May-2024) and BAJAJHFL
//     (Sep-2024) have no five-year history: same-window rows only. PNBHOUSING excluded (self).
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedianPb } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', EXR = '2023-03-17', RERATE = '2023-04-01', L12 = '2025-10-01';
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PNBHOUSING.json'), 'utf8'));
const A = M.annual, F = M.forecast.F;
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const pxAt = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x > d) break; v = p; } return v; };
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: medI(v), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);
const k = f => 1 + f / 100, p05 = x => Math.round(x * 20) / 20, half = x => Math.round(x * 2) / 2;

// ---- Book (₹ cr), profit (₹ cr) and shares in issue (cr) by fiscal year
const NW = {}, PAT = {}, SH = {};
A.labels.forEach((l, i) => { NW[yr(l)] = A.netWorth[i]; PAT[yr(l)] = A.pat[i]; });
F.years.forEach((y, i) => { NW[yr(y)] = F.netWorth[i]; PAT[yr(y)] = F.patAttrib[i]; SH[yr(y)] = F.shares; });
Object.assign(SH, { 2021: 16.82, 2022: 16.86, 2023: 16.886, 2024: 25.972, 2025: 25.993, 2026: F.shares }); // AR / presentations
const SH_PRE = 16.886, PROCEEDS = 2493.76;
const BV = y => NW[y] / SH[y];

// ---- House points (every 5th weekly close, as valuation-blend) + the as-of close
const S = raw('PNBHOUSING'), pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF);
const pts = forwardSeries('PNBHOUSING', M, 'eps').map(x => x[0]); if (pts.at(-1) < ASOF) pts.push(ASOF);
const pxOf = d => (d === ASOF ? M.price.last : pxAt(pxAll, d));
const pbNeutral = d => { const p = pxOf(d), y = fyOf(d); if (d >= EXR) return p / BV(y);
  const mv = p * SH_PRE + PROCEEDS; return mv / (y <= 2023 ? NW[y] + PROCEEDS : NW[y]); };
const pbExact = d => pxOf(d) / BV(fyOf(d)); // exact book, actual shares, no issue adjustment
const peNeutral = d => { const p = pxOf(d), y = fyOf(d); return d >= EXR ? p * SH[y] / PAT[y] : (p * SH_PRE + PROCEEDS) / PAT[y]; };
const ser = (fn, from, to = ASOF) => pts.filter(d => d >= from && d <= to).map(d => [d, fn(d)]).filter(x => isFinite(x[1]) && x[1] > 0);
const sPb = ser(pbNeutral, FROM), HPB = stat(sPb), HPB_EX = stat(ser(pbExact, FROM)), HPB_RR = stat(ser(pbNeutral, RERATE)), HPB_12 = stat(ser(pbNeutral, L12));
const FMR = forwardMedianPb('PNBHOUSING', M, { from: FROM }); // engine, Screener per-share history: the rule as written
const sPe = ser(peNeutral, FROM), HPE = stat(sPe), HPE_RR = stat(ser(peNeutral, RERATE));
const byFy = Object.entries(sPb.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {})).map(([key, s]) => ({ fy: key, med: stat(s).med, n: s.length }));
const pbLong = ser(pbNeutral, '2018-04-01');
const fwdPbNow = pbNeutral(ASOF), fwdPeNow = peNeutral(ASOF);

// ---- Housing-finance P/B factor on exact book values
const SET = ['LICHSGFIN', 'CANFINHOME', 'AAVAS', 'HOMEFIRST', 'APTUS'], SHORT = ['AADHARHFC', 'BAJAJHFL'];
const pbRow = (s, from) => { const X = raw(s), bv = (X.charts.pb['Book value'] || []).filter(([, v]) => v > 0), px = X.charts.price.Price;
  const v = px.filter(([d, p]) => d >= from && d <= ASOF && p).map(([d, p]) => p / pxAt(bv, d)).filter(x => x > 0 && isFinite(x));
  const cur = closes[s] / pxAt(bv, ASOF), med = medI(v); return { s, close: closes[s], bv: pxAt(bv, ASOF), cur, med, move: (cur / med - 1) * 100, n: v.length }; };
const factor = (syms, from) => { const rows = syms.map(s => pbRow(s, from)); return { rows, f: medI(rows.map(r => r.move)) }; };
const PB5 = factor(SET, W5), PBRR = factor(SET, RERATE), PB12 = factor(SET, L12), PB12all = factor([...SET, ...SHORT], L12);
const PBlarge = factor(['LICHSGFIN', 'CANFINHOME'], W5), PBaff = factor(['AAVAS', 'HOMEFIRST', 'APTUS'], W5), OWN5 = pbRow('PNBHOUSING', W5), OWN12 = pbRow('PNBHOUSING', L12);

// ---- Derived multiples: own forward median × five-year factor; P/B to 0.05x, P/E to a half-turn
const MULT = { pb: { base: p05(HPB.med * k(PB5.f)), bull: p05(HPB.p75 * k(PB5.f)), bear: p05(HPB.p25 * k(PB5.f)) },
  pe: { base: half(HPE.med * k(PB5.f)), bull: half(HPE.p75 * k(PB5.f)), bear: half(HPE.p25 * k(PB5.f)) } };
const SENS = [
  ['Base: own forward P/B since Apr-2021 (issue-neutral) × five-year HFC factor (five peers)', HPB.med, PB5.f],
  ['Rule as written: engine forward P/B on Screener per-share book (not issue-neutral) × five-year factor — FLAG', FMR.median, PB5.f],
  ['Exact book on shares in issue, no issue adjustment × five-year factor', HPB_EX.med, PB5.f],
  ['Post-rights/clean-up window (from 1-Apr-2023) × the peers\' same-window move — FLAG', HPB_RR.med, PBRR.f],
  ['Last 12 months × the peers\' 12-month move (BAJAJHFL method; seven names incl. AADHARHFC, BAJAJHFL)', HPB_12.med, PB12all.f],
  ['Large HFCs only (LICHSGFIN, CANFINHOME) five-year move', HPB.med, PBlarge.f],
  ['Affordable HFCs only (AAVAS, HOMEFIRST, APTUS) five-year move', HPB.med, PBaff.f],
  ['No sector factor', HPB.med, 0],
].map(([key, med, f]) => ({ k: key, med, f, m: p05(med * k(f)) }));

module.exports = { ASOF, FROM, W5, EXR, RERATE, L12, SET, SHORT, NW, PAT, SH, SH_PRE, PROCEEDS, BV, sPb, HPB, HPB_EX, HPB_RR, HPB_12, FMR, sPe, HPE, HPE_RR, byFy, pbLong,
  fwdPbNow, fwdPeNow, PB5, PBRR, PB12, PB12all, PBlarge, PBaff, OWN5, OWN12, MULT, SENS, medI, stat, k, p05, half, fyOf };
if (require.main === module) {
  const r2 = x => Math.round(x * 100) / 100, r1 = x => Math.round(x * 10) / 10;
  console.log('HPB', JSON.stringify(HPB), 'EX', r2(HPB_EX.med), 'RR', r2(HPB_RR.med), '12m', r2(HPB_12.med), 'engine', r2(FMR.median), 'now', r2(fwdPbNow));
  console.log('HPE', JSON.stringify(HPE), 'RR', r2(HPE_RR.med), 'now', r2(fwdPeNow));
  console.log('byFy', byFy.map(x => `${x.fy}:${r2(x.med)}`).join(' '));
  console.log('PB5', r2(PB5.f), PB5.rows.map(r => [r.s, r2(r.cur), r2(r.med), r1(r.move)]).join(' | '));
  console.log('RR', r2(PBRR.f), '12', r2(PB12.f), '12all', r2(PB12all.f), 'large', r2(PBlarge.f), 'aff', r2(PBaff.f), 'own5', r1(OWN5.move));
  console.log('MULT', JSON.stringify(MULT)); SENS.forEach(s => console.log(' ', r2(s.med), r2(s.f), '->', s.m, s.k));
}
// ---- P/E factor (cross-check only): peers' trailing P/E at the as-of close (Screener chart, latest point) vs five-year medians
const peRow = s => { const v = (raw(s).charts.pe?.['Price to Earning'] || []).filter(([d, x]) => d >= W5 && d <= ASOF && x > 0); const cur = pxAt(v, ASOF), med = medI(v.map(x => x[1])); return { s, cur, med, move: (cur / med - 1) * 100 }; };
const PE5 = { rows: SET.map(peRow) }; PE5.f = medI(PE5.rows.map(r => r.move));
MULT.pe = { base: half(HPE.med * k(PE5.f)), bull: half(HPE.p75 * k(PE5.f)), bear: half(HPE.p25 * k(PE5.f)) };
module.exports.PE5 = PE5;
if (require.main === module) console.log('PE5', Math.round(PE5.f * 10) / 10, PE5.rows.map(r => [r.s, r.cur, r.med, Math.round(r.move)]).join(' | '), 'MULT.pe', JSON.stringify(MULT.pe));
