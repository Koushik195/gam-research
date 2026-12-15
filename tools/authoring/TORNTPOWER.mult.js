// Torrent Power: own one-year-forward multiples since Apr-2021 and the sector factors (PLAYBOOK §4, §7c; 1-Dec decision).
//   EV/EBITDA (the SOTP's metric): EV = price × shares + borrowings (incl. leases) + minorities − cash − investments at the
//     latest published March balance sheet (annual results public by ~30-May); EBITDA = the next full year's operating
//     EBITDA before other income (Screener basis; our FY27E/FY28E for recent dates). Nabha Power (bought 25-Jun-2026 for an
//     EV of ₹6,889 cr) is outside every EV in the series (no balance sheet after Mar-26 was published by 30-Sep-2026), so
//     the forward EBITDA for FY27E/FY28E excludes Nabha too. Every weekly close (as ADANIPOWER.ctx.js, the EV/EBITDA
//     template). The series is bimodal (6-8x before the 2023-24 re-rating, 12-15x after), so the median is sensitive to
//     sampling: forwardSeries' every-5th-close points give 10.1x (shown as a sensitivity row). Trough rule on EBITDA: none.
//   P/E (cross-check): forward EPS to owners before material one-offs: FY25 excludes the one-time ₹637.09 cr deferred-tax
//     reversal (ar25); RLNG trading and merchant gas are recurring (sold every year FY22-FY26), so not removed.
//   P/B (sensitivity): price ÷ next year's book per share; factor on the nine peers' exact book (as NTPC.mult.js).
//   Factors: the nine other Power names (Torrent excluded), current vs median since 30-Sep-2021 (sector-factor.js:
//     P/E −6.40%, EV/EBITDA 0.00%). Regime break (the 2023-24 re-rating): window from 1-Apr-2024 with the peers' move
//     over the same window (EV/EBITDA −11.30%) is a sensitivity row.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardSeries } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const rawS = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TORNTPOWER.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'TORNTPOWER', 'research', 'assumptions.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const S = rawS('TORNTPOWER'), A = M.annual, F = M.forecast.F;
const ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', RERATE = '2024-04-01';
const SET = ['NTPC', 'POWERGRID', 'TATAPOWER', 'JSWENERGY', 'NHPC', 'NLCINDIA', 'SJVN', 'CESC', 'NAVA'];
const half = x => Math.round(x * 2) / 2, p05 = x => Math.round(x * 20) / 20;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stats = v => ({ med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), n: v.length, min: Math.min(...v), max: Math.max(...v) });
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);
const yrL = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const pxAt = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x > d) break; v = p; } return v; };
const price = M.price.last, shares = F.shares;

// Nabha inside our forecasts (genBuild): EBITDA by year
const G = AS.genBuild, NABHA_EB = G.nabhaEbAnnual.map((x, i) => x * G.nabhaShare[i]), NABHA_EV = 6889;
// Operating EBITDA (before other income) by fiscal year: actuals, then base-case forecasts ex-Nabha
const OP = {}, OPN = {};
A.labels.forEach((l, i) => { OP[yrL(l)] = A.ebitda[i]; });
F.years.forEach((y, i) => { OP[yrL(y)] = F.ebitda[i] - NABHA_EB[i]; OPN[yrL(y)] = F.ebitda[i]; });
const best3 = fy => Math.max(...[1, 2, 3].map(k => OP[fy - k] ?? -Infinity));
const troughEb = fy => !(OP[fy] > 0) || OP[fy] < 0.5 * best3(fy);

// Balance sheets (March, published by ~30-May)
const bs = S.tables['balance-sheet'], sch = S.schedules['balance-sheet'];
const bsBy = {};
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') { const y = +p.slice(-4); bsBy[y] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: sch['Other Assets']['Cash Equivalents'][p] || 0, nci: sch['Other Liabilities']['Non controlling int'][p] || 0, sh: bs.rows['Equity Capital'][i] / 10 }; } });
const bsAt = d => bsBy[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const evOf = (d, p) => { const q = bsAt(d); return p * q.sh + q.debt + q.nci - q.cash - q.inv; };
const HP = new Set(forwardSeries('TORNTPOWER', M, 'eps').map(x => x[0]));
const priceAll = S.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF), priceW = priceAll, priceHP = priceAll.filter(([d]) => HP.has(d));
const evRowsFrom = (from, hp = false) => (hp ? priceHP : priceW).filter(([d]) => d >= from).map(([d, p]) => { const fy = fyOf(d), ev = evOf(d, p); return { d, fy, p, ev, m: ev / OP[fy], t: troughEb(fy) }; });
const evRows = evRowsFrom(FROM);
if (evRows.some(r => r.t)) throw new Error('TORNTPOWER.mult: trough year inside the window: re-check the rule');
const OWN = stats(evRows.map(r => r.m)), OWNRR = stats(evRowsFrom(RERATE).map(r => r.m));
const OWNHP = stats(evRowsFrom(FROM, true).map(r => r.m)); // sensitivity: forwardSeries points (every 5th close)
const evByFy = [...new Set(evRows.map(r => r.fy))].map(fy => { const v = evRows.filter(r => r.fy === fy).map(r => r.m); return { fy: `FY${String(fy - 1).slice(2)}`, fwd: `FY${String(fy).slice(2)}`, med: medI(v), n: v.length, eb: OP[fy] }; });
const q26 = bsBy[2026], netDebt26 = q26.debt + q26.nci - q26.cash - q26.inv;
const evNow = price * shares + netDebt26 + NABHA_EV; // incl. Nabha's EV, now part of the group
const fwdEvNow = evNow / F.ebitda[1], fwdEvNowEx = (price * shares + netDebt26) / OP[2028];

// Sector factors: the nine peers, current vs median over a window (Screener charts; exchange close)
const P = Object.fromEntries(peersAsOf(SET, ASOF).map(p => [p.symbol, p]));
const medFrom = (s, ch, key, from) => medI((rawS(s).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const moveRows = (from) => SET.map(s => { const me = medFrom(s, 'evEbitda', 'EV Multiple', from), mp = medFrom(s, 'pe', 'Price to Earning', from);
  return { s, ev: P[s].evEbitda, medEv: me, mvEv: (P[s].evEbitda / me - 1) * 100, pe: P[s].pe, medPe: mp, mvPe: (P[s].pe / mp - 1) * 100 }; });
const MV5 = moveRows(W5), MVRR = moveRows(RERATE);
const r2 = x => Math.round(x * 100) / 100;
const FAC = { ev: r2(medI(MV5.map(r => +r.mvEv.toFixed(1)))), pe: r2(medI(MV5.map(r => +r.mvPe.toFixed(1)))), evRR: r2(medI(MVRR.map(r => +r.mvEv.toFixed(1)))), peRR: r2(medI(MVRR.map(r => +r.mvPe.toFixed(1)))) };
const k = f => 1 + f / 100;
const MULT = { base: half(OWN.med * k(FAC.ev)), bull: half(OWN.p75 * k(FAC.ev)), bear: half(OWN.p25 * k(FAC.ev)) };

// P/E cross-check on EPS before one-offs
const EPSA = {}, EPSR = {};
A.labels.forEach((l, i) => { EPSA[yrL(l)] = A.eps[i]; EPSR[yrL(l)] = A.eps[i]; });
EPSA[2025] = (2988.5 - 637.09) / 50.3903543;
F.years.forEach((y, i) => { EPSA[yrL(y)] = F.eps[i]; EPSR[yrL(y)] = F.eps[i]; });
const peRowsFrom = (from, E = EPSA) => priceW.filter(([d]) => d >= from).map(([d, p]) => p / E[fyOf(d)]);
const PEOWN = stats(peRowsFrom(FROM)), PEREP = stats(peRowsFrom(FROM, EPSR)), PERR = stats(peRowsFrom(RERATE));
const PEMULT = { base: half(PEOWN.med * k(FAC.pe)), bull: half(PEOWN.p75 * k(FAC.pe)), bear: half(PEOWN.p25 * k(FAC.pe)) };

// P/B (sensitivity): own forward P/B; factor on exact book (NTPC.mult.js method)
const BV = {}; A.labels.forEach((l, i) => { BV[yrL(l)] = A.bvps[i]; }); F.years.forEach((y, i) => { BV[yrL(y)] = F.bvps[i]; });
const PBOWN = stats(priceW.map(([d, p]) => p / BV[fyOf(d)]));
const pbRow = (s, from) => { const X = rawS(s), bv = (X.charts.pb['Book value'] || []).filter(([, v]) => v > 0), px = X.charts.price.Price;
  const v = px.filter(([d, p]) => d >= from && d <= ASOF && p).map(([d, p]) => p / pxAt(bv, d)).filter(x => x > 0 && isFinite(x));
  const cur = CL[s] / pxAt(bv, ASOF), med = medI(v); return { s, cur, med, move: (cur / med - 1) * 100 }; };
const PB5 = SET.map(s => pbRow(s, W5)), FACPB = medI(PB5.map(r => r.move));
const PBMULT = p05(PBOWN.med * k(FACPB));

module.exports = { M, AS, S, CL, ASOF, FROM, W5, RERATE, SET, half, p05, medI, pct, stats, fyOf, price, shares, NABHA_EB, NABHA_EV, OP, OPN, bsBy, netDebt26,
  evRows, OWN, OWNRR, OWNHP, evByFy, evNow, fwdEvNow, fwdEvNowEx, P, MV5, MVRR, FAC, k, MULT, EPSA, EPSR, PEOWN, PEREP, PERR, PEMULT, PBOWN, PB5, FACPB, PBMULT };

if (require.main === module) {
  const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
  console.log('OWN EV/EBITDA', JSON.stringify(Object.fromEntries(Object.entries(OWN).map(([a, b]) => [a, f2(b)]))), 'house points med', f2(OWNHP.med), f2(OWNHP.p25), f2(OWNHP.p75), 'RR', f2(OWNRR.med), f2(OWNRR.p25), f2(OWNRR.p75));
  console.log('byFy', evByFy.map(r => `${r.fy}→${r.fwd} ${f1(r.med)}x (${r.n}, EB ${Math.round(r.eb)})`).join(' | '));
  console.log('now', f1(fwdEvNow), 'ex-Nabha', f1(fwdEvNowEx), 'netDebt26', Math.round(netDebt26), 'FAC', JSON.stringify(FAC), 'MULT', JSON.stringify(MULT));
  console.log('MV5', MV5.map(r => `${r.s} ${f1(r.ev)}/${f1(r.medEv)} ${f1(r.mvEv)} | PE ${f1(r.pe)}/${f1(r.medPe)} ${f1(r.mvPe)}`).join('\n    '));
  console.log('PE', f2(PEOWN.med), f2(PEOWN.p25), f2(PEOWN.p75), 'rep', f2(PEREP.med), 'RR', f2(PERR.med), 'PEMULT', JSON.stringify(PEMULT));
  console.log('PB own', f2(PBOWN.med), 'FACPB', f2(FACPB), 'PBMULT', PBMULT, PB5.map(r => `${r.s} ${f2(r.cur)}/${f2(r.med)} ${f1(r.move)}`).join(' '));
}
