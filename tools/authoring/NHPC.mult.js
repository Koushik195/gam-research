// NHPC: own one-year-forward P/B and P/E since Apr-2021 (house points), the P/B sector factor on exact book for the
// nine power peers excluding NHPC, the P/E and EV/EBITDA factors (checked against the brief), the regime-break windows and
// the derived multiples (PLAYBOOK §4 and §7c; 1-Dec decision on regime breaks). Same method as POWERGRID.mult.js / NTPC.mult.js.
//   P/B: price / the next full fiscal year's book value per share (owners' equity; actuals from the model, then our
//        forecasts) at the house points (every 5th weekly close, valuation-blend forwardSeries), not rounded. Book value
//        does not collapse, so there is no trough test; no turnaround (NHPC has made a profit every year since listing).
//   P/B factor: each peer's trailing P/B at the 30-Sep-2026 close (exchange close / Screener's exact "Book value" series)
//        vs its own median over the window (weekly closes / book value then published). Screener's P/B chart is rounded.
//   P/E (cross-check): EPS before one-offs (after tax at 25.17%, attributable; Rs cr). FY26: deferred-tax remeasurement on
//        the move to the new regime (management: ~Rs900 cr net of the matching regulatory reversal, Q4FY26 call), interest
//        from beneficiary states Rs489.41 cr (Rs3.36 cr in FY25), insurance claims net of insured losses (+Rs104.71 cr),
//        earlier-year sales (-Rs57.16 cr), wind impairment (-Rs40.83 cr), interest paid to beneficiaries (-Rs107.84 cr).
//        FY25: earlier-year sales +Rs634.02 cr, Teesta-V business-interruption and insurance income net of insured losses
//        (+Rs474.51 cr), interest on arbitration awards (-Rs796.93 cr), pay-anomaly provision (-Rs383 cr) (AR FY26 notes
//        24-29; Q4FY26 call). FY22-FY24: Screener's "Exceptional items AT" (Rs325 / 0 / 65 cr). The Kishanganga
//        depreciation-moderation credit (~Rs205 cr a year) recurs and is kept.
//   Regime break: the 2023 PSU and power re-rating (window from 1-Jul-2023) — a sensitivity row and a flag, not the base.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NHPC.json'), 'utf8'));
const ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', RERATE = '2023-07-01', L6 = '2026-04-01';
const SET = ['NTPC', 'POWERGRID', 'TATAPOWER', 'JSWENERGY', 'TORNTPOWER', 'NLCINDIA', 'SJVN', 'CESC', 'NAVA'];
const A = M.annual, F = M.forecast.F, SH = 1004.5035, T = 0.2517;
const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100, k = f => 1 + f / 100;
const half = x => Math.round(x * 2) / 2, p05 = x => Math.round(x * 20) / 20;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const pxAt = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x > d) break; v = p; } return v; };

// ---- Book value and EPS by fiscal year (actuals, then base-case forecasts); one-offs after tax (Rs cr)
const BV = {}, REP = {};
A.labels.forEach((l, i) => { BV[yr(l)] = A.bvps[i]; REP[yr(l)] = A.eps[i]; });
F.years.forEach((y, i) => { BV[yr(y)] = F.bvps[i]; REP[yr(y)] = F.eps[i]; });
const at = x => x * (1 - T);
const ONEOFF = {
  2022: { exceptional: 325 }, 2024: { exceptional: 65 },
  2025: { priorSales: at(634.02), insuranceNet: at(586.43 - 111.92), arbitration: at(-796.93), payAnomaly: at(-383) },
  2026: { dtRemeasure: 900, beneficiaryInterest: at(489.41), insuranceNet: at(441.73 - 337.02), priorSales: at(-57.16), impairment: at(-40.83), interestToBeneficiary: at(-107.84) },
};
const ADJ = { ...REP }; for (const [y, o] of Object.entries(ONEOFF)) ADJ[y] = REP[y] - Object.values(o).reduce((s, x) => s + x, 0) / SH;

// ---- Own forward P/B (exact) and P/E (before one-offs) at the house points
const S = raw('NHPC'), pts = forwardSeries('NHPC', M, 'eps').map(x => x[0]);
const pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF);
const pbSer = from => pts.filter(d => d >= from).map(d => [d, pxAt(pxAll, d) / BV[fyOf(d)]]);
const sPb = pbSer(FROM), HPB = stat(sPb), HPB_RR = stat(pbSer(RERATE)), HPB_L6 = stat(pbSer(L6)), HPB_PRE = stat(sPb.filter(([d]) => d < RERATE));
const FM = forwardMedian('NHPC', M, { from: FROM });
const toAdj = ser => ser.map(([d, pe]) => { const y = fyOf(d); return [d, ADJ[y] !== REP[y] ? r1(pe * REP[y] / ADJ[y]) : pe]; });
const sPe = toAdj(FM.series), HPE = stat(sPe), HPE_R = stat(FM.series), HPE_RR = stat(sPe.filter(([d]) => d >= RERATE));
const byFy = Object.entries(sPb.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {}))
  .map(([key, s]) => [key, stat(s).med, s.length, stat(s).min, stat(s).max]);
const pbLong = pts.filter(d => d >= '2016-04-01').map(d => [d, r2(pxAt(pxAll, d) / BV[fyOf(d)])]).filter(x => x[1] > 0);
const TROUGH = [2024, 2025, 2026, 2027, 2028].map(y => { const pk = Math.max(ADJ[y - 1], ADJ[y - 2], ADJ[y - 3]); return { y: `FY${String(y).slice(2)}${y > 2026 ? 'E' : ''}`, eps: ADJ[y], peak: pk, ratio: ADJ[y] / pk }; });

// ---- P/B sector factor on exact book values (nine peers excluding NHPC; NHPC's own move shown, not used)
const pbRow = (s, from) => { const X = raw(s), bv = (X.charts.pb['Book value'] || []).filter(([, v]) => v > 0), px = X.charts.price.Price;
  const bvAt = d => pxAt(bv, d), pts2 = px.filter(([d, p]) => d >= from && d <= ASOF && p).map(([d, p]) => p / bvAt(d)).filter(x => x > 0 && isFinite(x));
  const cur = closes[s] / bvAt(ASOF), med = medI(pts2); return { s, bv: bvAt(ASOF), cur, med, move: (cur / med - 1) * 100, n: pts2.length }; };
const pbFactor = from => { const rows = SET.map(s => pbRow(s, from)); return { rows, f: medI(rows.map(r => r.move)) }; };
const PB5 = pbFactor(W5), PBRR = pbFactor(RERATE), PBL6 = pbFactor(L6), OWNPB = pbRow('NHPC', W5), OWNPBRR = pbRow('NHPC', RERATE);

// ---- P/E and EV/EBITDA sector factors (sector-factor.js method), checked against the brief
const { peersAsOf } = require('./asof-peers');
const P = Object.fromEntries(peersAsOf(['NHPC', ...SET], ASOF).map(p => [p.symbol, p]));
const medFrom = (s, ch, key, from) => medI((raw(s).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const peRow = (s, from) => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
  return { s, cur: P[s].pe, med: m, move: r1((P[s].pe / m - 1) * 100), curEv: P[s].evEbitda, medEv: me, moveEv: r1((P[s].evEbitda / me - 1) * 100) }; };
const PE5 = { rows: SET.map(s => peRow(s, W5)) }; PE5.pe = medI(PE5.rows.map(r => r.move)); PE5.ev = medI(PE5.rows.map(r => r.moveEv));
const OWNPE = peRow('NHPC', W5), REF = { pe: -6.4, ev: -1.5 };
if (Math.abs(PE5.pe - REF.pe) > 0.05 || Math.abs(PE5.ev - REF.ev) > 0.05) console.warn(`WARNING: NHPC factors ${PE5.pe}% / ${PE5.ev}% vs brief ${REF.pe}% / ${REF.ev}%`);

// ---- Derived multiples: own median x five-year factor; P/B to 0.05x, P/E to a half-turn; bull/bear = p75/p25 x factor
const MULT = { pb: { base: p05(HPB.med * k(PB5.f)), bull: p05(HPB.p75 * k(PB5.f)), bear: p05(HPB.p25 * k(PB5.f)) },
  pe: { base: half(HPE.med * k(REF.pe)), bull: half(HPE.p75 * k(REF.pe)), bear: half(HPE.p25 * k(REF.pe)) } };
const SENS = [
  ['Base: own forward P/B median since Apr-2021 × five-year P/B factor (nine peers, exact book)', HPB.med, PB5.f],
  ['Post-re-rating window (from 1-Jul-2023) × the peers\' same-window move — FLAG', HPB_RR.med, PBRR.f],
  ['Last six months only (from 1-Apr-2026) × same-window move (not the rule)', HPB_L6.med, PBL6.f],
  ['NHPC\'s own five-year move instead of the sector\'s (not the rule)', HPB.med, OWNPB.move],
  ['No sector adjustment (not the rule)', HPB.med, 0],
].map(([k0, med, f]) => ({ k: k0, med, f, m: p05(med * k(f)) }));

module.exports = { ASOF, FROM, W5, RERATE, L6, SET, SH, M, F, A, BV, REP, ADJ, ONEOFF, sPb, HPB, HPB_RR, HPB_L6, HPB_PRE, sPe, HPE, HPE_R, HPE_RR, FM, byFy, pbLong,
  TROUGH, PB5, PBRR, PBL6, OWNPB, OWNPBRR, P, PE5, OWNPE, REF, MULT, SENS, medI, pctl, stat, r1, r2, k, half, p05, fyOf, pxAt, pxAll };
if (require.main === module) {
  console.log('HPB', JSON.stringify(HPB), '\nRR', JSON.stringify(HPB_RR), 'PRE', r2(HPB_PRE.med), 'L6', r2(HPB_L6.med));
  console.log('HPE', JSON.stringify(HPE), 'rep', HPE_R.med, 'RR', HPE_RR.med, 'ADJ', [2022, 2023, 2024, 2025, 2026].map(y => r2(ADJ[y])), 'troughYears', JSON.stringify(FM.troughYears));
  console.log('byFy', JSON.stringify(byFy.map(x => [x[0], r2(x[1]), x[2]])));
  console.log('PB5', r2(PB5.f), PB5.rows.map(r => [r.s, r2(r.cur), r2(r.med), r1(r.move), r.n]).join(' '), '\nRR', r2(PBRR.f), 'L6', r2(PBL6.f), 'OWN', r1(OWNPB.move), r2(OWNPB.cur), r2(OWNPB.med), 'OWNRR', r1(OWNPBRR.move));
  console.log('PE5', PE5.pe, PE5.ev, 'OWN', JSON.stringify(OWNPE), 'MULT', JSON.stringify(MULT)); SENS.forEach(s => console.log(' ', r2(s.med), r2(s.f), '->', s.m, s.k));
  console.log('trough', JSON.stringify(TROUGH.map(t => [t.y, r2(t.eps), r2(t.ratio)])));
}
