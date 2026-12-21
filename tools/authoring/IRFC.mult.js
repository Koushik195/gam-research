// IRFC: own one-year-forward P/B (primary) and P/E (cross-check) since Apr-2021 at the house points, the sector factors,
// the regime-break windows and the derived multiples (PLAYBOOK §4, §7b, §7c; 1-Dec decision on regime breaks).
//   Own P/B: price / the next full fiscal year's book value per share (actuals from the model, then our forecasts) at the
//     house points (every 5th weekly close, as valuation-blend forwardSeries), NOT rounded to 0.1x. Book value does not
//     collapse, so there is no trough test; IRFC has never made a loss, so no turnaround rule. Listed 29-Jan-2021, so the
//     Apr-2021 window starts after listing: the recent-listing rule does not bite.
//   Sector factor (base, brief): ten-lender set, HDBFS.ctx.js peer() logic (Screener P/B and P/E series; current = the
//     30-Sep-2026 exchange close scaled from the last weekly point, vs each peer's own median since 30-Sep-2021).
//   Government-financier set (PFC, RECLTD, HUDCO; IRFC itself shown, not used): sensitivity only, both on peer() logic
//     and on exact book values (Screener's "Book value" series), because the P/B chart is rounded to 0.1x and PFC and
//     REC trade near 1x.
//   Regime break: the mid-2023 rail/PSU re-rating (forward P/B 0.87x on 21-Jul-2023 -> 1.97x by 15-Sep-2023 and up to
//     5.0x in 2024). Published on the rule as written; post-break window x the peers' same-window move is a flagged row.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian, forwardMedianPb } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IRFC.json'), 'utf8'));
const ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', RERATE = '2023-07-01', NIL = '2025-04-01', L6 = '2026-04-01';
const TEN = ['BAJFINANCE', 'CHOLAFIN', 'SHRIRAMFIN', 'MUTHOOTFIN', 'SBICARD', 'MANAPPURAM', 'LTF', 'M&MFIN', 'POONAWALLA', 'ABCAPITAL'];
const GOV = ['PFC', 'RECLTD', 'HUDCO'];
const A = M.annual, F = M.forecast.F, SH = 1306.8506;
const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100, k = f => 1 + f / 100;
const half = x => Math.round(x * 2) / 2, p05 = x => Math.round(x * 20) / 20;
const medOf = a => { const s = a.filter(x => x != null).sort((x, y) => x - y), m = s.length / 2; return s.length ? (s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2) : null; };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const pxAt = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x > d) break; if (p != null) v = p; } return v; };

// ---- Book value and EPS by fiscal year (actuals, then base-case forecasts)
const BV = {}, REP = {};
A.labels.forEach((l, i) => { BV[yr(l)] = A.bvps[i]; REP[yr(l)] = A.eps[i]; });
F.years.forEach((y, i) => { BV[yr(y)] = F.bvps[i]; REP[yr(y)] = F.eps[i]; });
// One-offs (small): FY26 other income includes ~Rs50 cr of interest on an income-tax refund (Q3FY26; misc income Rs53.27 cr
// vs Rs3.23 cr in FY25). FX gains/losses on foreign borrowings: FY24 Rs0.01 cr, FY25 Rs0.24 cr, FY26 nil. Q1FY27's Rs130 cr
// FX gain is not in any forecast (forecasts carry no one-offs).
const ONEOFF = { 2026: 50 };
const ADJ = { ...REP }; for (const [y, c] of Object.entries(ONEOFF)) ADJ[y] = REP[y] - c / SH;

// ---- Own forward P/B (exact) and P/E at the house points
const S = raw('IRFC'), pts = forwardSeries('IRFC', M, 'eps').map(x => x[0]);
const pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF);
const pbSer = (from, to = '9999') => pts.filter(d => d >= from && d <= to).map(d => [d, pxAt(pxAll, d) / BV[fyOf(d)]]);
const sPb = pbSer(FROM), HPB = stat(sPb), HPB_RR = stat(pbSer(RERATE)), HPB_PRE = stat(pbSer(FROM, '2023-06-30')), HPB_NIL = stat(pbSer(NIL)), HPB_L6 = stat(pbSer(L6));
const HOUSE = forwardMedianPb('IRFC', M, { from: FROM });
const pbNow = closes.IRFC / BV[fyOf(ASOF)];
const FM = forwardMedian('IRFC', M, { from: FROM });
const toAdj = ser => ser.map(([d, pe]) => { const y = fyOf(d); return [d, ADJ[y] !== REP[y] ? r1(pe * REP[y] / ADJ[y]) : pe]; });
const sPe = toAdj(FM.series), HPE = stat(sPe), HPE_R = stat(FM.series);
const peNow = closes.IRFC / REP[fyOf(ASOF)];
const byFy = Object.entries(sPb.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {}))
  .map(([key, s]) => [key, stat(s).med, s.length, stat(s).min, stat(s).max]);
const pbLong = pts.filter(d => d >= FROM).map(d => [d, r2(pxAt(pxAll, d) / BV[fyOf(d)])]);

// ---- Peer factors. peer() logic (HDBFS.ctx.js): Screener P/B / P/E series, current scaled to the exchange close.
function peer(sym, from, minN) {
  const P0 = raw(sym), wk = pxAt(P0.charts.price.Price, ASOF), c = closes[sym] ?? wk, kk = c / wk;
  const ser = (ch, nm) => (P0.charts[ch]?.[nm] || []);
  const med = (s) => { const v = s.filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]).sort((a, z) => a - z); return v.length >= minN ? v[Math.floor(v.length / 2)] : null; };
  const pbS = ser('pb', 'Price to book value'), peS = ser('pe', 'Price to Earning');
  const pb = pxAt(pbS, ASOF) * kk, pe = pxAt(peS, ASOF) * kk, pbMed = med(pbS), peMed = med(peS);
  // exact book: weekly close / Screener "Book value" then published
  const bv = (P0.charts.pb?.['Book value'] || []).filter(([, v]) => v > 0), pxs = P0.charts.price.Price;
  const ex = pxs.filter(([d, p]) => d >= from && d <= ASOF && p).map(([d, p]) => p / pxAt(bv, d)).filter(x => x > 0 && isFinite(x));
  const exCur = c / pxAt(bv, ASOF), exMed = ex.length >= minN ? medOf(ex) : null;
  return { s: sym, basis: P0.basis, close: c, pb, pbMed, pbMove: pbMed ? (pb / pbMed - 1) * 100 : null, pe, peMed, peMove: peMed ? (pe / peMed - 1) * 100 : null,
    bv: pxAt(bv, ASOF), exCur, exMed, exMove: exMed ? (exCur / exMed - 1) * 100 : null };
}
const factor = (set, from, minN) => { const rows = set.map(s => peer(s, from, minN)); return { rows, pb: medOf(rows.map(r => r.pbMove)), pe: medOf(rows.map(r => r.peMove)), ex: medOf(rows.map(r => r.exMove)) }; };
const T5 = factor(TEN, W5, 200), TRR = factor(TEN, RERATE, 100), TNIL = factor(TEN, NIL, 50), TL6 = factor(TEN, L6, 20);
const G5 = factor(GOV, W5, 200), GRR = factor(GOV, RERATE, 100), OWN5 = peer('IRFC', W5, 200);
const REF = { pb: -4.5, pe: -17.4 };
if (Math.abs(T5.pb - REF.pb) > 0.05 || Math.abs(T5.pe - REF.pe) > 0.05) console.warn(`WARNING: ten-lender factors ${r2(T5.pb)}% / ${r2(T5.pe)}% vs brief ${REF.pb}% / ${REF.pe}%`);
const FPB = T5.pb, FPE = T5.pe;

// ---- Derived multiples: own median x five-year factor; P/B to 0.05x, P/E to a half-turn; bull/bear = p75/p25 x factor
const MULT = { pb: { base: p05(HPB.med * k(FPB)), bull: p05(HPB.p75 * k(FPB)), bear: p05(HPB.p25 * k(FPB)) },
  pe: { base: half(HPE.med * k(FPE)), bull: half(HPE.p75 * k(FPE)), bear: half(HPE.p25 * k(FPE)) } };
const SENS = [
  ['Base: own forward P/B median since Apr-2021 × ten-lender five-year P/B factor', HPB.med, FPB],
  ['Government-financier set instead (PFC, REC, HUDCO; peer() logic)', HPB.med, G5.pb],
  ['Government-financier set on exact book values', HPB.med, G5.ex],
  ['Post-re-rating window (from 1-Jul-2023) × ten lenders\' same-window move — FLAG', HPB_RR.med, TRR.pb],
  ['Post-re-rating window × government financiers\' same-window move — FLAG', HPB_RR.med, GRR.pb],
  ['Since the NIL MoR target (from 1-Apr-2025) × ten lenders\' same-window move (not the rule)', HPB_NIL.med, TNIL.pb],
  ['Pre-re-rating window only (Apr-2021 to Jun-2023), no factor (not the rule)', HPB_PRE.med, 0],
  ['IRFC\'s own five-year P/B move instead of the sector\'s (not the rule)', HPB.med, OWN5.pbMove],
].map(([k0, med, f]) => ({ k: k0, med, f, m: p05(med * k(f)) }));

module.exports = { ASOF, FROM, W5, RERATE, NIL, L6, TEN, GOV, SH, M, F, A, BV, REP, ADJ, ONEOFF, sPb, HPB, HPB_RR, HPB_PRE, HPB_NIL, HPB_L6, HOUSE, pbNow, FM, sPe, HPE, HPE_R, peNow,
  byFy, pbLong, T5, TRR, TNIL, TL6, G5, GRR, OWN5, REF, FPB, FPE, MULT, SENS, medOf, pctl, stat, r1, r2, k, half, p05, fyOf, pxAt, pxAll };
if (require.main === module) {
  const j = x => JSON.stringify(x, (key, v) => (typeof v === 'number' ? r2(v) : v));
  console.log('HPB', j(HPB), 'house(0.1x)', HOUSE.median, 'now', r2(pbNow), '\nRR', j(HPB_RR), '\nPRE', j(HPB_PRE), '\nNIL', j(HPB_NIL), '\nL6', j(HPB_L6));
  console.log('HPE', j(HPE), 'rep', j(HPE_R), 'peNow', r2(peNow), 'trough', FM.troughYears, 'ADJ', [2023, 2024, 2025, 2026].map(y => r2(ADJ[y])));
  console.log('byFy', j(byFy));
  for (const [nm, X] of [['T5', T5], ['TRR', TRR], ['TNIL', TNIL], ['TL6', TL6], ['G5', G5], ['GRR', GRR]]) console.log(nm, 'pb', r2(X.pb), 'pe', r2(X.pe), 'ex', r2(X.ex), X.rows.map(r => `${r.s}:${r2(r.pb)}/${r2(r.pbMed)}=${r1(r.pbMove)} pe ${r1(r.pe)}/${r1(r.peMed)}=${r1(r.peMove)} ex ${r2(r.exCur)}/${r2(r.exMed)}=${r1(r.exMove)}`).join(' | '));
  console.log('OWN5', j(OWN5), '\nMULT', j(MULT)); SENS.forEach(s => console.log(' ', r2(s.med), r2(s.f), '->', s.m, s.k));
}
