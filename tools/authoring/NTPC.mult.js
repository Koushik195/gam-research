// NTPC: own one-year-forward P/B and P/E since Apr-2021 (house points), the P/B sector factor on exact book values, the
// regime-break windows and the derived multiples (PLAYBOOK §4 and §7c; 1-Dec decision on regime breaks).
//   P/B: price / the next full fiscal year's book value per share (owners' equity; actuals from the model, then our
//        forecasts), at the house points (every 5th weekly close, valuation-blend forwardSeries), NOT rounded to 0.1x.
//        Book value does not collapse, so there is no trough test; no turnaround rule.
//   P/B factor: each of the nine power peers' trailing P/B at the 30-Sep-2026 close (exchange close / latest published book
//        per share, Screener's exact "Book value" series) vs its own median over the window (weekly closes / book value
//        then published). Screener's P/B chart is rounded to 0.1x, so it is not used (PLAYBOOK §7c).
//   P/E (cross-check): house points restated to EPS before one-offs: FY25 and FY26 remove the company's own standalone
//        adjustments (reported less adjusted standalone PAT: Rs1,633 cr and Rs3,632 cr: regulatory-deferral movements,
//        prior-period sales, the FY26 tax-regime switch); FY23-FY24 reported (no company figure found). Factor -5.40%.
//   Regime breaks: (1) the 2023 power/PSU re-rating (window from 1-Jul-2023); (2) NGEL's listing (27-Nov-2024), after
//        which part of NTPC's price is a listed stake: the ex-NGEL core multiple since then. Both are sensitivity rows.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NTPC.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'NTPC', 'research', 'assumptions.json'), 'utf8'));
const ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', RERATE = '2023-07-01', NGLIST = '2024-11-27', L6 = '2026-04-01';
const SET = ['POWERGRID', 'TATAPOWER', 'JSWENERGY', 'NHPC', 'TORNTPOWER', 'NLCINDIA', 'SJVN', 'CESC', 'NAVA'];
const A = M.annual, F = M.forecast.F, SH = 969.6667;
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

// ---- Book value and EPS by fiscal year (actuals, then base-case forecasts)
const BV = {}, REP = {};
A.labels.forEach((l, i) => { BV[yr(l)] = A.bvps[i]; REP[yr(l)] = A.eps[i]; });
F.years.forEach((y, i) => { BV[yr(y)] = F.bvps[i]; REP[yr(y)] = F.eps[i]; });
const STD = { 2025: { rep: 19649, adj: 18016 }, 2026: { rep: 23162, adj: 19530 } }; // standalone PAT, Q4FY26 OFS / call
const ADJ = { ...REP }; for (const [y, s] of Object.entries(STD)) ADJ[y] = REP[y] - (s.rep - s.adj) / SH;

// ---- Own forward P/B (exact) and P/E (before one-offs) at the house points
const S = raw('NTPC'), pts = forwardSeries('NTPC', M, 'eps').map(x => x[0]);
const pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF);
const pbSer = from => pts.filter(d => d >= from).map(d => [d, pxAt(pxAll, d) / BV[fyOf(d)]]);
const sPb = pbSer(FROM), HPB = stat(sPb), HPB_RR = stat(pbSer(RERATE)), HPB_L6 = stat(pbSer(L6));
const FM = forwardMedian('NTPC', M, { from: FROM });
const toAdj = ser => ser.map(([d, pe]) => { const y = fyOf(d); return [d, ADJ[y] !== REP[y] ? r1(pe * REP[y] / ADJ[y]) : pe]; });
const sPe = toAdj(FM.series), HPE = stat(sPe), HPE_R = stat(FM.series);
const byFy = Object.entries(sPb.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {}))
  .map(([key, s]) => [key, stat(s).med, s.length, stat(s).min, stat(s).max]);
const pbLong = pts.filter(d => d >= '2016-04-01').map(d => [d, r2(pxAt(pxAll, d) / BV[fyOf(d)])]).filter(x => x[1] > 0);
const TROUGH = [2024, 2025, 2026, 2027, 2028].map(y => { const pk = Math.max(ADJ[y - 1], ADJ[y - 2], ADJ[y - 3]); return { y: `FY${String(y).slice(2)}${y > 2026 ? 'E' : ''}`, eps: ADJ[y], peak: pk, ratio: ADJ[y] / pk }; });

// ---- Ex-NGEL core multiple since NGEL's listing: (price - stake at market) / (forward BVPS - NGEL attributable book)
const NG = AS.ngelBuild, NGPX = raw('NTPCGREEN').charts.price.Price.filter(([d]) => d <= ASOF);
const ngBook = { 2025: 18440, 2026: NG.bookMar26 }; NG.pat.forEach((p, i) => { ngBook[2027 + i] = ngBook[2026 + i] + p; });
const ngBvps = y => ngBook[y] * NG.stakePct / 100 / SH;
const coreSer = pts.filter(d => d >= NGLIST).map(d => { const p = pxAt(pxAll, d), stake = NG.ntpcShares * pxAt(NGPX, d) / SH, y = fyOf(d);
  return [d, (p - stake) / (BV[y] - ngBvps(y)), stake / p * 100]; });
const HCORE = stat(coreSer), HPB_NG = stat(pbSer(NGLIST));

// ---- P/B sector factor on exact book values (nine peers; NTPC itself shown, not used)
const pbRow = (s, from) => { const X = raw(s), bv = (X.charts.pb['Book value'] || []).filter(([, v]) => v > 0), px = X.charts.price.Price;
  const bvAt = d => pxAt(bv, d), pts2 = px.filter(([d, p]) => d >= from && d <= ASOF && p).map(([d, p]) => p / bvAt(d)).filter(x => x > 0 && isFinite(x));
  const cur = closes[s] / bvAt(ASOF), med = medI(pts2); return { s, bv: bvAt(ASOF), cur, med, move: (cur / med - 1) * 100, n: pts2.length }; };
const pbFactor = from => { const rows = SET.map(s => pbRow(s, from)); return { rows, f: medI(rows.map(r => r.move)) }; };
const PB5 = pbFactor(W5), PBRR = pbFactor(RERATE), PBNG = pbFactor(NGLIST), PBL6 = pbFactor(L6), OWNPB = pbRow('NTPC', W5);

// ---- P/E and EV/EBITDA sector factors (sector-factor.js method), checked against the brief
const { peersAsOf } = require('./asof-peers');
const P = Object.fromEntries(peersAsOf(['NTPC', ...SET], ASOF).map(p => [p.symbol, p]));
const medFrom = (s, ch, key, from) => medI((raw(s).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const peRow = (s, from) => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
  return { s, cur: P[s].pe, med: m, move: r1((P[s].pe / m - 1) * 100), curEv: P[s].evEbitda, medEv: me, moveEv: r1((P[s].evEbitda / me - 1) * 100) }; };
const PE5 = { rows: SET.map(s => peRow(s, W5)) }; PE5.pe = medI(PE5.rows.map(r => r.move)); PE5.ev = medI(PE5.rows.map(r => r.moveEv));
const OWNPE = peRow('NTPC', W5), REF = { pe: -5.4, ev: -1.5 };
if (Math.abs(PE5.pe - REF.pe) > 0.05 || Math.abs(PE5.ev - REF.ev) > 0.05) console.warn(`WARNING: NTPC factors ${PE5.pe}% / ${PE5.ev}% vs brief ${REF.pe}% / ${REF.ev}%`);

// ---- Derived multiples: own median x five-year factor; P/B to 0.05x, P/E to a half-turn; bull/bear = p75/p25 x factor
const MULT = { core: { base: p05(HPB.med * k(PB5.f)), bull: p05(HPB.p75 * k(PB5.f)), bear: p05(HPB.p25 * k(PB5.f)) },
  pe: { base: half(HPE.med * k(REF.pe)), bull: half(HPE.p75 * k(REF.pe)), bear: half(HPE.p25 * k(REF.pe)) } };
const SENS = [
  ['Base: own forward P/B median since Apr-2021 × five-year P/B factor (nine peers, exact book)', HPB.med, PB5.f],
  ['Post-re-rating window (from 1-Jul-2023) × the peers\' same-window move — FLAG', HPB_RR.med, PBRR.f],
  ['Post-NGEL-listing window (from 27-Nov-2024), ex-NGEL core multiple × same-window move — FLAG', HCORE.med, PBNG.f],
  ['Last six months only (from 1-Apr-2026) × same-window move (not the rule)', HPB_L6.med, PBL6.f],
  ['NTPC\'s own five-year move instead of the sector\'s (not the rule)', HPB.med, OWNPB.move],
  ['No sector adjustment (the rough chart read of ~0%)', HPB.med, 0],
].map(([k0, med, f]) => ({ k: k0, med, f, m: p05(med * k(f)) }));

module.exports = { ASOF, FROM, W5, RERATE, NGLIST, L6, SET, SH, M, F, A, BV, REP, ADJ, STD, sPb, HPB, HPB_RR, HPB_L6, HPB_NG, sPe, HPE, HPE_R, FM, byFy, pbLong,
  TROUGH, coreSer, HCORE, ngBook, ngBvps, PB5, PBRR, PBNG, PBL6, OWNPB, P, PE5, OWNPE, REF, MULT, SENS, medI, pctl, stat, r1, r2, k, half, p05, fyOf, pxAt, NGPX, pxAll };
if (require.main === module) {
  console.log('HPB', JSON.stringify(HPB), '\nRR', r2(HPB_RR.med), 'L6', r2(HPB_L6.med), 'NG', r2(HPB_NG.med), 'CORE', JSON.stringify(HCORE), 'core last', coreSer.slice(-2).map(x => [x[0], r2(x[1]), r1(x[2])]));
  console.log('HPE', JSON.stringify(HPE), 'rep', HPE_R.med, 'ADJ', [2023, 2024, 2025, 2026].map(y => r2(ADJ[y])));
  console.log('byFy', JSON.stringify(byFy.map(x => [x[0], r2(x[1]), x[2]])));
  console.log('PB5', r2(PB5.f), PB5.rows.map(r => [r.s, r2(r.cur), r2(r.med), r1(r.move)]).join(' '), '\nRR', r2(PBRR.f), 'NG', r2(PBNG.f), 'L6', r2(PBL6.f), 'OWN', r1(OWNPB.move));
  console.log('PE5', PE5.pe, PE5.ev, 'OWN', JSON.stringify(OWNPE), 'MULT', JSON.stringify(MULT)); SENS.forEach(s => console.log(' ', r2(s.med), r2(s.f), '->', s.m, s.k));
  console.log('trough', JSON.stringify(TROUGH.map(t => [t.y, r2(t.eps), r2(t.ratio)])), 'ngBook', JSON.stringify(ngBook));
}
