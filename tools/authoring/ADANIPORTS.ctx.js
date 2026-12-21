// Adani Ports and Special Economic Zone initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== PORTS / INFRASTRUCTURE-ASSET PEER SET AND MEASURE (set here first, 18-Dec-2026; JSWINFRA and GMRAIRPORT match it) =====
// MEASURE: EV/EBITDA analogue of the house sector factor (PLAYBOOK 7c): each peer's trailing EV/EBITDA at the 30-Sep-2026
//   close vs its own five-year median (Screener weekly series from 30-Sep-2021, positive points only), median across the
//   set: `node tools/authoring/sector-factor.js --metric ev --set <set>`. A report whose own window is shorter than five
//   years (JSWINFRA: listed 3-Oct-2023; any turnaround window) uses the same set's move over its own window (`--from`).
// NATURAL SET (listed owners/operators of ports, airports and rail-container terminals): ADANIPORTS, GPPL, CONCOR,
//   JSWINFRA, GMRAIRPORT. Usable five-year names: ADANIPORTS, GPPL, CONCOR. Each report excludes itself.
// EXCLUDED, with reasons:
//   JSWINFRA   listed 3-Oct-2023: no five-year median (recent-listing rule). Sensitivity row on its own window only.
//   GMRAIRPORT distorted: net losses in every year FY21-FY25 (P/E unusable; power-set rule "loss years inside the window");
//              Screener's EV/EBITDA series starts 11-Feb-2022 (after the GMR Power and Urban Infra demerger); FY22 EBITDA was
//              a Covid trough; and the 2024 merger of GMR Airports into the listed company took equity capital from Rs604 cr
//              to Rs1,056 cr while 100% of airport EBITDA and debt were consolidated before and after, so EV is not like for
//              like across the window (same reason AMBUJACEM/ACC are out of the cement set). Sensitivity row only.
//   AEGISLOG, AEGISVOPAK  liquid/gas terminals: AEGISLOG windfall-distorted (AEGISVOPAK.ctx.js), AEGISVOPAK listed Jun-2025.
//   IRB        toll roads: EBITDA includes unrealised fair-value gains on InvIT units since Dec-2024 (IRB.ctx.js).
//   Adani group companies (ADANIENT, ADANIGREEN, ADANIENSOL, ADANIPOWER): already out of the power set; not port peers.
// THIN-PEER RULE: for ADANIPORTS the natural set leaves two usable names (GPPL, CONCOR), fewer than three, so the set is
//   widened with the settled power set of PLAYBOOK 7c (regulated or concession-based infrastructure assets, as IRB did):
//   NTPC, POWERGRID, TATAPOWER, JSWENERGY, NHPC, TORNTPOWER, NLCINDIA, SJVN, CESC, NAVA.
//   INFRASTRUCTURE-ASSET SET (13 names, one set for all three reports, full set, median move, each excluding itself):
//     ADANIPORTS, GPPL, CONCOR + the ten power names.
// FIVE-YEAR FACTORS AT 30-SEP-2026 (sector-factor.js):
//   ADANIPORTS (excluding self, 12 names): EV/EBITDA -1.95%, P/E -7.35%.
//   Names outside the set (JSWINFRA, GMRAIRPORT), all 13 names, five-year: EV/EBITDA -1.50%, P/E -6.40%.
//   JSWINFRA own window from 6-Oct-2023, all 13 names + GMRAIRPORT shown: EV/EBITDA about -10% (recompute on your window).
// SENSITIVITY ROWS every report shows: natural sub-set only (GPPL, CONCOR: EV/EBITDA -14.85%; with ADANIPORTS -3.40%),
//   set with GMRAIRPORT (-2.40%), power names only (-0.75%), no sector factor.
// PRIMARY METHOD (ports): EV/EBITDA on Sep-28E, the street's method (see the method note below, completed with the report).
// ==============================================================================================================================
// METHOD NOTE (ADANIPORTS, completed 18-Dec-2026): seven of the nine dated post-Q1FY27 notes disclose a method; all seven use
//   EV/EBITDA on FY28E or one-year-forward consolidated EBITDA (five as one multiple of 16-17x, two as a sum of the parts at
//   10-20x by business). So: consolidated EBITDA on Sep-28E × one derived multiple, less net debt at Sep-27E (borrowings incl.
//   leases − cash − deposits − investments at book, incl. equity-accounted JVs) and minorities at book.
//   Multiple = own ONE-YEAR-FORWARD EV/EBITDA since Apr-2021 (every weekly close + the 30-Sep-2026 close; EV at the latest
//   published balance sheet; forward EBITDA = next full year's Screener operating profit, our FY27E/FY28E for recent dates),
//   × (1 + the set's five-year EV/EBITDA move above). NQXT (bought for 14.38 cr shares on 23-Dec-2025 with ~₹4,535 cr of
//   debt) is in FY27 EBITDA, so for dates from 1-Apr-2025 until the Mar-26 balance sheet was public we add the NQXT shares
//   (if not yet issued) and its debt to EV (acquisition-neutral, as GODREJPROP/PRESTIGE do for share issues); the unadjusted
//   median is a sensitivity row. Trough rule on EBITDA: no year qualifies. P/E is a cross-check (same construction, P/E move).
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ADANIPORTS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ADANIPORTS.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'ADANIPORTS', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01';
const SH = C.shares, NQXT_DATE = SH.nqxtDate, NQXT_DEBT = C.balanceMar26.nqxtDebtJun26, BS26_PUBLIC = '2026-05-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const pc2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), QS = SG.quarterly, Q1 = QS[QS.length - 1];
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ix = fy => F.years.indexOf(fy);
const SEGK = AS.segments.map(s => s.key);
const segSum = (field, i) => SEGK.reduce((t, k) => t + F.seg[k][field][i], 0);
[0, 1, 2].forEach(i => { if (Math.abs(segSum('revenue', i) - F.sales[i]) > 1 || Math.abs(segSum('adjEbitda', i) - F.ebitda[i]) > 1) throw new Error('ADANIPORTS segment check failed ' + F.years[i]); });

// 1) Own one-year-forward EV/EBITDA since Apr-2021 (every weekly close + the 30-Sep close)
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], sbs = S.schedules['balance-sheet'];
const cashS = sbs['Other Assets']['Cash Equivalents'], nciS = sbs['Other Liabilities']['Non controlling int'];
const opBy = {}, bsBy = {}, shBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') bsBy[+p.slice(-4)] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p], nci: nciS[p] || 0 }; });
A.labels.forEach((l, i) => { shBy[2000 + +l.slice(2, 4)] = A.shares[i]; });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsYear = d => (d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
const troughEb = fy => { const pk = Math.max(opBy[fy - 1], opBy[fy - 2], opBy[fy - 3]); return !(opBy[fy] > 0) || opBy[fy] < 0.5 * pk; };
const weekly = S.charts.price.Price.filter(([d]) => d >= FROM && d < ASOF).concat([[ASOF, CL.ADANIPORTS]]);
const evAt = (d, p, adjust) => {
  const y = bsYear(d), q = bsBy[y]; let sh = shBy[y], extra = 0;
  if (adjust && d >= '2025-04-01' && d < BS26_PUBLIC) { sh = SH.asOf; extra = NQXT_DEBT; } // NQXT in forward EBITDA, not yet in EV
  else if (!adjust && d >= NQXT_DATE && d < BS26_PUBLIC) sh = SH.asOf; // shares issued (unadjusted: no debt added)
  return p * sh + q.debt - q.cash - q.inv + q.nci + extra;
};
const evRows = weekly.map(([d, p]) => { const fy = fyOf(d), ev = evAt(d, p, true); return { d, fy, p, ev, m: ev / opBy[fy], u: evAt(d, p, false) / opBy[fy], t: troughEb(fy) }; });
const evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evKept.length, unadj: pct(evKept.map(r => r.u), 0.5) };
const OWN_POST = pct(evKept.filter(r => r.d >= '2023-02-03').map(r => r.m), 0.5), OWN_PRE = pct(evKept.filter(r => r.d < '2023-01-24').map(r => r.m), 0.5); // regime break: the 24-Jan-2023 short-seller report
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: opBy[fy], n: evRows.filter(r => r.fy === fy).length, trough: troughEb(fy) }]));
const evNow = evRows[evRows.length - 1];
const q26 = bsBy[2026], netDebt26 = q26.debt - q26.cash - q26.inv, OT = AS.otherTreasury.base;
const evCoreNow = mcap + netDebt26 + q26.nci;
const fwdEvNow = evCoreNow / F.ebitda[1], fwdEv27 = evCoreNow / F.ebitda[0], fwdEvSep = evCoreNow / sep(F.ebitda);
const crash = { pre: weekly.find(([d]) => d === '2023-01-20'), post: weekly.find(([d]) => d === '2023-02-03') };
module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, CL, ASOF, ASOF_TXT, FROM, SH, NQXT_DEBT, n0, n1, pc, pc1, pc2, half, medOf, pct, SA, yr, A26, QS, Q1, price, shares, mcap, sep, ix, SEGK, segSum,
  opBy, evRows, evKept, OWN, OWN_POST, OWN_PRE, evTroughFy, evByFy, evNow, netDebt26, OT, evCoreNow, fwdEvNow, fwdEv27, fwdEvSep, q26, crash, fyOf, weekly };
Object.assign(module.exports, require('./ADANIPORTS.ctx2')(module.exports, { peersAsOf, forwardMedian, buyAt, sellAt, ratingFor, fs, path }));
