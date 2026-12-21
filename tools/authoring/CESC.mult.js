// CESC: own one-year-forward multiples since Apr-2021 and the sector factors (PLAYBOOK §4, §7c; 1-Dec decision).
//   P/B (the SOTP's metric for the Kolkata, thermal and distribution businesses; PL and HDFC Securities value them on
//     book / regulated equity): price ÷ the next full fiscal year's book per share (owners; actuals, then our forecasts) at
//     the house points (every 5th weekly close, valuation-blend forwardSeries), as NHPC.mult.js. Book value does not
//     collapse, so no trough test. Factor: each of the nine other Power names' P/B at the 30-Sep-2026 close (exchange
//     close / Screener's exact "Book value" series) vs its own median since 30-Sep-2021 (weekly closes / book then
//     published); median of nine (NHPC.mult.js pbRow).
//   EV/EBITDA (the renewables part; all three brokers that disclose a method value Purvah on EV/EBITDA): EV = price ×
//     shares + borrowings (incl. leases) + minorities − cash and bank − investments at the latest published March balance
//     sheet (annual results public by ~30-May); EBITDA = the next full year's operating profit before other income and
//     regulatory income (Screener basis, as TORNTPOWER/TATAPOWER); every weekly close (TORNTPOWER.mult.js). The ReNew
//     SPVs (SPA Aug-2026, not completed by 30-Sep-2026) sit in no published balance sheet, so their EBITDA is taken out
//     of our FY27E/FY28E in the series (the Nabha precedent). Trough test on EBITDA: none (FY23 ₹2,274 cr = 69% of FY21).
//   P/E (cross-check): forward reported EPS (forwardMedian). No material one-off can be cleanly separated: Screener's
//     exceptional items are ₹0-68 cr after tax a year (mostly fund gains); the FY26 ₹576 cr regulatory "discounting"
//     charge is a recurring part of how CESC books regulatory income (₹62 cr in FY25). Both are sensitivity rows.
//   Regime break: P/B and P/E re-rated between Oct-2023 and Jan-2024 (forward P/B ~0.9x → 1.6-1.9x); EV/EBITDA did not.
//     Window from 1-Jan-2024 with the peers' move over the same window is a sensitivity row and a flag.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CESC.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CESC', 'research', 'assumptions.json'), 'utf8'));
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', RERATE = '2024-01-01', L6 = '2026-04-01';
const SET = ['NTPC', 'POWERGRID', 'TATAPOWER', 'JSWENERGY', 'NHPC', 'TORNTPOWER', 'NLCINDIA', 'SJVN', 'NAVA'];
const A = M.annual, F = M.forecast.F, SH = 132.557043, S = raw('CESC');
const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100, k = f => 1 + f / 100;
const half = x => Math.round(x * 2) / 2, p05 = x => Math.round(x * 20) / 20;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = v => ({ med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length });
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);
const pxAt = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x > d) break; v = p; } return v; };
const pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF);

// ---- Own forward P/B (exact; house points) and P/E (reported)
const BV = {}, EPS = {}, OP = {};
A.labels.forEach((l, i) => { BV[yr(l)] = A.bvps[i]; EPS[yr(l)] = A.eps[i]; OP[yr(l)] = A.ebitda[i]; });
const RN = AS.reBuild.renew, rnEb = F.years.map((_, i) => RN.eb * RN.share[i]);
F.years.forEach((y, i) => { BV[yr(y)] = F.bvps[i]; EPS[yr(y)] = F.eps[i]; OP[yr(y)] = F.ebitda[i] - rnEb[i]; });
const pts = forwardSeries('CESC', M, 'eps').map(x => x[0]);
const pbSer = from => pts.filter(d => d >= from).map(d => [d, pxAt(pxAll, d) / BV[fyOf(d)]]);
const sPb = pbSer(FROM), HPB = stat(sPb.map(x => x[1])), HPB_RR = stat(pbSer(RERATE).map(x => x[1])), HPB_L6 = stat(pbSer(L6).map(x => x[1]));
const HPB_PRE = stat(sPb.filter(([d]) => d < RERATE).map(x => x[1]));
const FM = forwardMedian('CESC', M, { from: FROM }), sPe = FM.series, HPE = stat(sPe.map(x => x[1])), HPE_RR = stat(sPe.filter(([d]) => d >= RERATE).map(x => x[1]));
const exAT = raw('CESC').schedules['profit-loss']['Net Profit']['Exceptional items AT'];
const peAdj = (adj) => stat(sPe.map(([d, pe]) => { const y = fyOf(d), a = adj[y] || 0; return a ? pe * EPS[y] / (EPS[y] - a / SH) : pe; }));
const HPE_EX = peAdj(Object.fromEntries([2022, 2023, 2024, 2025, 2026].map(y => [y, exAT[`Mar ${y}`] || 0])));
const HPE_DISC = peAdj({ 2026: -576.45 * (1 - 0.2517) }); // FY26 EPS with the discounting charge added back (after tax)
const byFy = Object.entries(sPb.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push(v); return o; }, {}))
  .map(([key, v]) => [key, stat(v).med, v.length, stat(v).min, stat(v).max]);

// ---- P/B factor on exact book (nine peers; CESC's own move shown, not used)
const pbRow = (s, from) => { const X = raw(s), bv = (X.charts.pb['Book value'] || []).filter(([, v]) => v > 0), px = X.charts.price.Price;
  const bvAt = d => pxAt(bv, d), v = px.filter(([d, p]) => d >= from && d <= ASOF && p).map(([d, p]) => p / bvAt(d)).filter(x => x > 0 && isFinite(x));
  const cur = closes[s] / bvAt(ASOF), med = medI(v); return { s, bv: bvAt(ASOF), cur, med, move: (cur / med - 1) * 100, n: v.length }; };
const pbFactor = from => { const rows = SET.map(s => pbRow(s, from)); return { rows, f: r2(medI(rows.map(r => r.move))) }; };
const PB5 = pbFactor(W5), PBRR = pbFactor(RERATE), PBL6 = pbFactor(L6), OWNPB = pbRow('CESC', W5);

// ---- Own forward EV/EBITDA, every weekly close
const bs = S.tables['balance-sheet'], sch = S.schedules['balance-sheet'], bsBy = {};
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) bsBy[+p.slice(-4)] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: sch['Other Assets']['Cash Equivalents'][p] || 0, nci: sch['Other Liabilities']['Non controlling int'][p] || 0 }; });
const bsAt = d => bsBy[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const best3 = fy => Math.max(...[1, 2, 3].map(j => OP[fy - j] ?? -Infinity));
const evRowsFrom = from => pxAll.filter(([d]) => d >= from).map(([d, p]) => { const q = bsAt(d), fy = fyOf(d), ev = p * SH + q.debt + q.nci - q.cash - q.inv; return { d, fy, ev, m: ev / OP[fy], t: OP[fy] < 0.5 * best3(fy) }; });
const evRows = evRowsFrom(FROM);
if (evRows.some(r => r.t)) throw new Error('CESC.mult: EBITDA trough inside the window: re-check the rule');
const OWN = stat(evRows.map(r => r.m)), OWNRR = stat(evRowsFrom(RERATE).map(r => r.m));
const evByFy = [...new Set(evRows.map(r => r.fy))].map(fy => ({ fy: `FY${String(fy - 1).slice(2)}`, fwd: `FY${String(fy).slice(2)}`, med: medI(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: OP[fy] }));

// ---- P/E and EV/EBITDA factors (sector-factor.js method), checked against the brief
const P = Object.fromEntries(peersAsOf(['CESC', ...SET], ASOF).map(p => [p.symbol, p]));
const medFrom = (s, ch, key, from) => medI((raw(s).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const moveRows = from => SET.map(s => { const me = medFrom(s, 'evEbitda', 'EV Multiple', from), mp = medFrom(s, 'pe', 'Price to Earning', from);
  return { s, ev: P[s].evEbitda, medEv: me, mvEv: (P[s].evEbitda / me - 1) * 100, pe: P[s].pe, medPe: mp, mvPe: (P[s].pe / mp - 1) * 100 }; });
const MV5 = moveRows(W5), MVRR = moveRows(RERATE);
const FAC = { ev: r2(medI(MV5.map(r => +r.mvEv.toFixed(1)))), pe: r2(medI(MV5.map(r => +r.mvPe.toFixed(1)))), evRR: r2(medI(MVRR.map(r => +r.mvEv.toFixed(1)))), peRR: r2(medI(MVRR.map(r => +r.mvPe.toFixed(1)))), pb: PB5.f, pbRR: PBRR.f };
const REF = { pe: -5.4, ev: -1.5 };
if (Math.abs(FAC.pe - REF.pe) > 0.05 || Math.abs(FAC.ev - REF.ev) > 0.05) console.warn(`WARNING: CESC factors ${FAC.pe}% / ${FAC.ev}% vs brief ${REF.pe}% / ${REF.ev}%`);

// ---- Derived multiples: own median × five-year factor (P/B to 0.05x; EV/EBITDA and P/E to a half-turn)
const MULT = {
  pb: { base: p05(HPB.med * k(FAC.pb)), bull: p05(HPB.p75 * k(FAC.pb)), bear: p05(HPB.p25 * k(FAC.pb)) },
  ev: { base: half(OWN.med * k(FAC.ev)), bull: half(OWN.p75 * k(FAC.ev)), bear: half(OWN.p25 * k(FAC.ev)) },
  pe: { base: half(HPE.med * k(FAC.pe)), bull: half(HPE.p75 * k(FAC.pe)), bear: half(HPE.p25 * k(FAC.pe)) },
};
const SENS = [
  ['Base: own forward P/B median since Apr-2021 × five-year P/B factor (nine peers, exact book)', HPB.med, FAC.pb],
  ['After the re-rating (from 1-Jan-2024) × the peers\' same-window P/B move — FLAG', HPB_RR.med, FAC.pbRR],
  ['Last six months only (from 1-Apr-2026) × same-window move (not the rule)', HPB_L6.med, PBL6.f],
  ['Before the re-rating only (Apr-2021 to Dec-2023), five-year factor (not the rule)', HPB_PRE.med, FAC.pb],
  ['No sector adjustment (not the rule)', HPB.med, 0],
].map(([k0, med, f]) => ({ k: k0, med, f, m: p05(med * k(f)) }));
const fwdEvNow = (closes.CESC * SH + bsBy[2026].debt + bsBy[2026].nci - bsBy[2026].cash - bsBy[2026].inv) / OP[2028];

module.exports = { ASOF, FROM, W5, RERATE, L6, SET, SH, M, AS, F, A, S, BV, EPS, OP, rnEb, sPb, HPB, HPB_RR, HPB_L6, HPB_PRE, FM, sPe, HPE, HPE_RR, HPE_EX, HPE_DISC,
  byFy, PB5, PBRR, PBL6, OWNPB, bsBy, evRows, OWN, OWNRR, evByFy, P, MV5, MVRR, FAC, REF, MULT, SENS, fwdEvNow, medI, stat, r1, r2, k, half, p05, fyOf, pxAt, pxAll, closes };
if (require.main === module) {
  console.log('PB own', JSON.stringify(HPB), '\n RR', r2(HPB_RR.med), 'PRE', r2(HPB_PRE.med), 'L6', r2(HPB_L6.med), 'byFy', JSON.stringify(byFy.map(x => [x[0], r2(x[1]), x[2]])));
  console.log('PB factor', PB5.f, PB5.rows.map(r => `${r.s} ${r2(r.cur)}/${r2(r.med)} ${r1(r.move)}`).join(', '), '| RR', PBRR.f, 'L6', PBL6.f, 'own', r1(OWNPB.move));
  console.log('EV own', JSON.stringify(OWN), 'RR', r2(OWNRR.med), 'byFy', JSON.stringify(evByFy.map(r => [r.fy, r2(r.med), Math.round(r.eb)])), 'now', r2(fwdEvNow));
  console.log('PE own', JSON.stringify(HPE), 'RR', HPE_RR.med, 'exAT', HPE_EX.med, 'disc', r2(HPE_DISC.med), 'trough', JSON.stringify(FM.troughYears));
  console.log('FAC', JSON.stringify(FAC), 'MULT', JSON.stringify(MULT)); SENS.forEach(s => console.log(' ', r2(s.med), s.f, '->', s.m, s.k));
}
