// NLC India: own one-year-forward multiples since Apr-2021, the sector factors and the derived multiples for the SOTP
// (PLAYBOOK §4 and §7c; 1-Dec decision on regime breaks).
//   P/B (the core of the SOTP): price / the next full fiscal year's book value per share (owners; actuals from the model,
//        then our forecasts), at the house points (every 5th weekly close, valuation-blend forwardSeries). Book does not
//        collapse, so no trough test; NLC has been profitable throughout, so no turnaround rule.
//   EV/EBITDA (NIRL, the street's metric for renewables): EV = price x shares + borrowings + minorities - cash - investments
//        at the latest published March balance sheet (results public by ~30-May); EBITDA = the next full fiscal year's
//        operating EBITDA before other income (Screener basis; our forecasts for recent dates); every weekly close (the
//        TORNTPOWER/ADANIPOWER EV template). Trough rule on EBITDA: none (FY24 Rs3,438 cr = 60% of FY23).
//   P/E (cross-check): forward EPS before exceptional items. FY21-FY25: Screener's "Profit for PE" (attributable, after
//        stripping regulatory-deferral movements after tax). FY26: re-taxed core (PBT less regulatory-deferral income and
//        the other-income one-offs, at a 31% tax rate, less normal minorities), which also strips the Rs955.77 cr
//        deferred-tax credit. FY24 fails the trough test (core EPS < 50% of FY23's), so FY23-24 dates using FY24 drop out.
//   Factors: the nine other Power names. P/B on exact book (Screener's "Book value" series and weekly closes, as
//        NHPC.mult.js / NTPC.mult.js); P/E -5.40% and EV/EBITDA 0.00% (sector-factor.js, reproduced and checked here).
//   Regime break: the 2023 PSU/power re-rating (NLC's forward P/B went from ~0.6x to ~1.5-2.5x); window from 1-Jul-2023
//        with the peers' same-window move is a FLAGGED sensitivity row, not the base.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NLCINDIA.json'), 'utf8'));
const ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', RERATE = '2023-07-01', L6 = '2026-04-01';
const SET = ['NTPC', 'POWERGRID', 'TATAPOWER', 'JSWENERGY', 'NHPC', 'TORNTPOWER', 'SJVN', 'CESC', 'NAVA'];
const A = M.annual, F = M.forecast.F, SH = 138.6637;
const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100, k = f => 1 + f / 100;
const half = x => Math.round(x * 2) / 2, p05 = x => Math.round(x * 20) / 20;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => (Array.isArray(x) ? x[1] : x)); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const pxAt = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x > d) break; v = p; } return v; };
const S = raw('NLCINDIA');

// ---- Book value, EBITDA and EPS by fiscal year (actuals, then base-case forecasts)
const BV = {}, REP = {}, ADJ = {}, OP = {};
A.labels.forEach((l, i) => { BV[yr(l)] = A.bvps[i]; OP[yr(l)] = A.ebitda[i]; });
const pl = S.tables['profit-loss'], pfe = S.schedules['profit-loss']['Net Profit']['Profit for PE'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { const y = +p.slice(-4); REP[y] = pl.rows['EPS in Rs'][i]; if (pfe[p] != null) ADJ[y] = pfe[p] / SH; } });
const CORE26 = { pbt: 3875.12, rda: 909.48, oiOneOffs: 631.57, etr: 31, mi: 57.4 + 116.7 }; // AR FY26; mi = 11% of NTPL PBT x (1-25.17%) + 49% of NUPPL PAT
CORE26.pat = (CORE26.pbt - CORE26.rda - CORE26.oiOneOffs) * (1 - CORE26.etr / 100) - CORE26.mi; ADJ[2026] = CORE26.pat / SH;
F.years.forEach((y, i) => { BV[yr(y)] = F.bvps[i]; REP[yr(y)] = F.eps[i]; ADJ[yr(y)] = F.eps[i]; OP[yr(y)] = F.ebitda[i]; });
const troughEps = y => { const pk = Math.max(...[1, 2, 3].map(j => ADJ[y - j] ?? -Infinity)); return !(ADJ[y] > 0) || ADJ[y] < 0.5 * pk; };
const TROUGH = [2022, 2023, 2024, 2025, 2026, 2027, 2028].map(y => ({ y: `FY${String(y).slice(2)}${y > 2026 ? 'E' : ''}`, eps: ADJ[y], peak: Math.max(ADJ[y - 1], ADJ[y - 2], ADJ[y - 3]), t: troughEps(y) }));

// ---- Own forward P/B (exact) and P/E (before exceptional items) at the house points
const pts = forwardSeries('NLCINDIA', M, 'eps').map(x => x[0]);
const pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF);
const pbSer = from => pts.filter(d => d >= from).map(d => [d, pxAt(pxAll, d) / BV[fyOf(d)]]);
const sPb = pbSer(FROM), HPB = stat(sPb), HPB_RR = stat(pbSer(RERATE)), HPB_L6 = stat(pbSer(L6));
const byFy = Object.entries(sPb.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {}))
  .map(([key, s]) => [key, stat(s).med, s.length, stat(s).min, stat(s).max]);
const pbLong = pts.filter(d => d >= '2016-04-01').map(d => [d, r2(pxAt(pxAll, d) / BV[fyOf(d)])]).filter(x => x[1] > 0);
const peAll = pts.filter(d => d >= FROM).map(d => [d, pxAt(pxAll, d) / ADJ[fyOf(d)], troughEps(fyOf(d))]);
const sPe = peAll.filter(x => !x[2]).map(x => [x[0], x[1]]), HPE = stat(sPe), HPE_ALL = stat(peAll.map(x => x[1]));
const FM = forwardMedian('NLCINDIA', M, { from: FROM }), HPE_R = stat(FM.series); // reported-EPS sensitivity

// ---- Own forward EV/EBITDA, every weekly close
const bs = S.tables['balance-sheet'], sch = S.schedules['balance-sheet'], bsBy = {};
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') { const y = +p.slice(-4); bsBy[y] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: sch['Other Assets']['Cash Equivalents'][p] || 0, nci: sch['Other Liabilities']['Non controlling int'][p] || 0, sh: bs.rows['Equity Capital'][i] / 10 }; } });
const bsAt = d => bsBy[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const evOf = (d, p) => { const q = bsAt(d); return p * q.sh + q.debt + q.nci - q.cash - q.inv; };
const best3 = fy => Math.max(...[1, 2, 3].map(j => OP[fy - j] ?? -Infinity));
const evRows = from => pxAll.filter(([d]) => d >= from).map(([d, p]) => { const fy = fyOf(d); return { d, fy, p, ev: evOf(d, p), m: evOf(d, p) / OP[fy], t: !(OP[fy] > 0) || OP[fy] < 0.5 * best3(fy) }; });
const EVR = evRows(FROM);
if (EVR.some(r => r.t)) throw new Error('NLCINDIA.mult: EBITDA trough year inside the window: re-check the rule');
const HEV = stat(EVR.map(r => r.m)), HEV_RR = stat(evRows(RERATE).map(r => r.m)), HEV_L6 = stat(evRows(L6).map(r => r.m));
const evNow = (() => { const q = bsBy[2026]; return { ev: closes.NLCINDIA * SH + q.debt + q.nci - q.cash - q.inv, q }; })();

// ---- P/B sector factor on exact book values (nine peers; NLC's own move shown, not used)
const pbRow = (s, from) => { const X = raw(s), bv = (X.charts.pb['Book value'] || []).filter(([, v]) => v > 0), px = X.charts.price.Price;
  const bvAt = d => pxAt(bv, d), pts2 = px.filter(([d, p]) => d >= from && d <= ASOF && p).map(([d, p]) => p / bvAt(d)).filter(x => x > 0 && isFinite(x));
  const cur = closes[s] / bvAt(ASOF), med = medI(pts2); return { s, bv: bvAt(ASOF), cur, med, move: (cur / med - 1) * 100, n: pts2.length }; };
const pbFactor = from => { const rows = SET.map(s => pbRow(s, from)); return { rows, f: medI(rows.map(r => r.move)) }; };
const PB5 = pbFactor(W5), PBRR = pbFactor(RERATE), PBL6 = pbFactor(L6), OWNPB = pbRow('NLCINDIA', W5);

// ---- P/E and EV/EBITDA sector factors (sector-factor.js method), checked against the brief
const P = Object.fromEntries(peersAsOf(['NLCINDIA', ...SET], ASOF).map(p => [p.symbol, p]));
const medFrom = (s, ch, key, from) => medI((raw(s).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const peRow = (s, from) => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
  return { s, cur: P[s].pe, med: m, move: r1((P[s].pe / m - 1) * 100), curEv: P[s].evEbitda, medEv: me, moveEv: r1((P[s].evEbitda / me - 1) * 100) }; };
const PE5 = { rows: SET.map(s => peRow(s, W5)) }; PE5.pe = medI(PE5.rows.map(r => r.move)); PE5.ev = medI(PE5.rows.map(r => r.moveEv));
const PERR = { rows: SET.map(s => peRow(s, RERATE)) }; PERR.ev = medI(PERR.rows.map(r => r.moveEv));
const OWNPE = peRow('NLCINDIA', W5), REF = { pe: -5.4, ev: 0 };
if (Math.abs(PE5.pe - REF.pe) > 0.05 || Math.abs(PE5.ev - REF.ev) > 0.05) console.warn(`WARNING: NLCINDIA factors ${PE5.pe}% / ${PE5.ev}% vs brief ${REF.pe}% / ${REF.ev}%`);

// ---- Derived multiples: own median x five-year factor; P/B to 0.05x, EV/EBITDA and P/E to a half-turn; bull/bear = p75/p25
const MULT = { core: { base: p05(HPB.med * k(PB5.f)), bull: p05(HPB.p75 * k(PB5.f)), bear: p05(HPB.p25 * k(PB5.f)) },
  nirl: { base: half(HEV.med * k(REF.ev)), bull: half(HEV.p75 * k(REF.ev)), bear: half(HEV.p25 * k(REF.ev)) },
  pe: { base: half(HPE.med * k(REF.pe)), bull: half(HPE.p75 * k(REF.pe)), bear: half(HPE.p25 * k(REF.pe)) } };
const SENS = [
  ['Base: own forward P/B median since Apr-2021 × five-year P/B factor (nine peers, exact book)', HPB.med, PB5.f],
  ['Post-re-rating window (from 1-Jul-2023) × the peers\' same-window move — FLAG', HPB_RR.med, PBRR.f],
  ['Last six months only (from 1-Apr-2026) × same-window move (not the rule)', HPB_L6.med, PBL6.f],
  ['NLC\'s own five-year P/B move instead of the sector\'s (not the rule)', HPB.med, OWNPB.move],
  ['No sector adjustment (not the rule)', HPB.med, 0],
].map(([k0, med, f]) => ({ k: k0, med, f, m: p05(med * k(f)) }));

module.exports = { ASOF, FROM, W5, RERATE, L6, SET, SH, M, F, A, BV, REP, ADJ, OP, CORE26, TROUGH, troughEps, sPb, HPB, HPB_RR, HPB_L6, byFy, pbLong,
  peAll, sPe, HPE, HPE_ALL, HPE_R, FM, EVR, HEV, HEV_RR, HEV_L6, evNow, bsBy, PB5, PBRR, PBL6, OWNPB, P, PE5, PERR, OWNPE, REF, MULT, SENS,
  medI, pctl, stat, r1, r2, k, half, p05, fyOf, pxAt, pxAll };
if (require.main === module) {
  console.log('HPB', JSON.stringify(HPB), '\nRR', JSON.stringify(HPB_RR), 'L6', r2(HPB_L6.med));
  console.log('byFy', JSON.stringify(byFy.map(x => [x[0], r2(x[1]), x[2]])));
  console.log('ADJ', JSON.stringify(Object.fromEntries(Object.entries(ADJ).filter(([y]) => y >= 2019).map(([y, v]) => [y, r2(v)]))), 'REP', JSON.stringify(Object.fromEntries(Object.entries(REP).filter(([y]) => y >= 2021))));
  console.log('TROUGH', JSON.stringify(TROUGH.map(t => [t.y, r2(t.eps), r2(t.peak), t.t])));
  console.log('HPE', JSON.stringify(HPE), 'all', r1(HPE_ALL.med), 'rep', JSON.stringify(HPE_R), FM.troughYears);
  console.log('HEV', JSON.stringify(HEV), 'RR', r2(HEV_RR.med), 'L6', r2(HEV_L6.med), 'now', Math.round(evNow.ev), 'n', EVR.length);
  console.log('PB5', r2(PB5.f), PB5.rows.map(r => [r.s, r2(r.cur), r2(r.med), r1(r.move), r.n]).join(' '), '\nRR', r2(PBRR.f), 'L6', r2(PBL6.f), 'OWN', r1(OWNPB.move), r2(OWNPB.cur), r2(OWNPB.med));
  console.log('PE5', PE5.pe, PE5.ev, 'PERR ev', PERR.ev, 'OWN', JSON.stringify(OWNPE), '\nMULT', JSON.stringify(MULT)); SENS.forEach(s => console.log(' ', r2(s.med), r2(s.f), '->', s.m, s.k));
}
