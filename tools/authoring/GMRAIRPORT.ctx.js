// GMR Airports initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== METHOD NOTE (18-Dec-2026) =====
// STREET: sum of the parts by airport (JM Financial: operational airports 21.2x EV/EBITDA + Bhogapuram at 2.5x invested
//   capital + land; ICICI Securities: DCF by airport + land + non-aero at 25-60x earnings). P/E is unusable (losses FY15-FY25,
//   FY26 EPS Rs0.16). HOUSE FORM (GUIDES, DLF/IRB precedent): consolidated EBITDA on Sep-28E × one derived EV/EBITDA multiple,
//   less net debt at Sep-27E (borrowings incl. leases and the ADP FCCB, less cash and investments at book) and minorities at
//   book (valuation adjustment line); the street's SOTP is the cross-check (with the DCF).
// OWN MULTIPLE: one-year-forward EV/EBITDA on every weekly close from 11-Feb-2022 + the 30-Sep-2026 close.
//   Window start: the energy/urban-infra demerger into GPUIL (effective Dec-2021; Screener's EV/EBITDA series starts
//   11-Feb-2022): before it the share price carried non-airport businesses (PLAYBOOK §4 "from listing / demerger if later").
//   Trough rule on forward EBITDA: no forward year qualifies (FY23 1,727 cr is 76% of FY22's 2,285 cr). Turnaround rule
//   (24-Nov): not applicable: EBITDA never was a loss; the loss-to-profit break is in EPS, which we do not use. The step-up
//   from the Delhi CP4 tariff (FY26) is shown as a flagged post-break row (1-Dec regime-break rule).
//   MERGER-NEUTRAL SHARE COUNT: EBITDA and debt of GMR Airports Ltd were 100% consolidated before and after the Jul-2024 merger;
//   only ADP's 49% moved from minorities (at book) into listed shares (341.06 cr), and the KIA FCCB into 111.24 cr shares
//   (10-Jul-2024). So every date uses the post-merger 1,055.90 cr shares (1,066.10 cr at the 30-Sep close, after the
//   29-Sep-2026 OCRPS conversion); the double count (ADP's book minorities and the KIA FCCB, both < Rs3,000 cr) is small.
//   The rule as written on actual shares outstanding is a sensitivity row.
//   DILUTION: the remaining OCRPS (250.2 cr shares) and the ADP FCCB (~67 cr shares) are left out of history AND target
//   (consistent with the market price per share); the fully diluted construction of both is a sensitivity row.
// SECTOR MOVE: outside the ADANIPORTS infrastructure-asset set (see its note), so all 13 names, over our own window
//   (from 11-Feb-2022): `node tools/authoring/sector-factor.js --metric ev --from 2022-02-11 --set <13 names>` = -3.00%.
// ==============================================================================================================================
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GMRAIRPORT', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GMRAIRPORT.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'GMRAIRPORT', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2022-02-11', FROM_TXT = '11-Feb-2022';
const SH = C.shares, SH0 = SH.basicMar26, SH1 = SH.asOf, DIL = SH.ocrps.remainingShares + SH.fccb.sharesPrincipal;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const pc2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), QS = SG.quarterly, Q1 = QS[QS.length - 1], qq = q => QS.find(r => r.q === q);
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const SEGK = AS.segments.map(s => s.key);
const segSum = (field, i) => SEGK.reduce((t, k) => t + F.seg[k][field][i], 0);
[0, 1, 2].forEach(i => { if (Math.abs(segSum('revenue', i) - F.sales[i]) > 1 || Math.abs(segSum('adjEbitda', i) - F.ebitda[i]) > 1) throw new Error('GMRAIRPORT segment check failed ' + F.years[i]); });
if (Math.abs(shares - SH1) > 0.01) throw new Error(`GMRAIRPORT share count ${shares} != ${SH1} (patch not applied?)`);
if (Math.abs(yr('FY26').coEbitda - A.ebitda[A.labels.indexOf('FY26')]) > 2) throw new Error('GMRAIRPORT FY26 segment EBITDA does not tie to Screener');

// 1) Own one-year-forward EV/EBITDA from 11-Feb-2022 (every weekly close + the 30-Sep close)
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], sbs = S.schedules['balance-sheet'];
const cashS = sbs['Other Assets']['Cash Equivalents'], nciS = sbs['Other Liabilities']['Non controlling int'];
const FCCB_CARRY = { 2023: 2395.88, 2024: 2395.88, 2025: 2395.88, 2026: SH.fccb.carry }; // AR FY26 note 17 (Mar-25, Mar-26); Mar-23/24 at the Mar-25 figure (approximation, diluted row only)
const opBy = {}, bsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') bsBy[+p.slice(-4)] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p], nci: nciS[p] || 0 }; });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1); // next full fiscal year
const bsYear = d => (d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
const troughEb = fy => { const pk = Math.max(opBy[fy - 1], opBy[fy - 2], opBy[fy - 3]); return !(opBy[fy] > 0) || opBy[fy] < 0.5 * pk; };
const actualShares = d => (d < '2024-07-10' ? 603.59 : d < '2024-07-25' ? 714.83 : d < '2026-09-29' ? SH0 : SH1);
const neutralShares = d => (d < '2026-09-29' ? SH0 : SH1);
const ndAt = d => { const q = bsBy[bsYear(d)]; return q.debt - q.cash - q.inv + q.nci; };
const evAt = (d, p, mode) => {
  if (mode === 'dil') { const y = bsYear(d), f = FCCB_CARRY[y] || 0; return p * (SH0 + SH.ocrps.issued * 40 + (f ? SH.fccb.sharesPrincipal : 0)) + ndAt(d) - f; }
  return p * (mode === 'act' ? actualShares(d) : neutralShares(d)) + ndAt(d);
};
const priceAll = S.charts.price.Price.filter(([d]) => d < ASOF).concat([[ASOF, CL.GMRAIRPORT]]);
const mkRows = from => priceAll.filter(([d]) => d >= from).map(([d, p]) => { const fy = fyOf(d), e = opBy[fy]; return { d, fy, p, m: evAt(d, p) / e, u: evAt(d, p, 'act') / e, dl: evAt(d, p, 'dil') / e, t: troughEb(fy) }; });
const evRows = mkRows(FROM), evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evKept.length, unadj: pct(evKept.map(r => r.u), 0.5), dil: pct(evKept.map(r => r.dl), 0.5), dilP25: pct(evKept.map(r => r.dl), 0.25) };
const rows2021 = mkRows('2021-04-01'), OWN21 = pct(rows2021.filter(r => !r.t).map(r => r.m), 0.5);
const POST_FROM = '2024-04-01', OWN_POST = pct(evKept.filter(r => r.d >= POST_FROM).map(r => r.m), 0.5), OWN_PRE = pct(evKept.filter(r => r.d < POST_FROM).map(r => r.m), 0.5);
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: opBy[fy], n: evRows.filter(r => r.fy === fy).length, trough: troughEb(fy) }]));
const evNow = evRows[evRows.length - 1];
const q26 = bsBy[2026], netDebt26 = q26.debt - q26.cash - q26.inv;
const evCoreNow = mcap + netDebt26 + q26.nci;
const fwdEvNow = evCoreNow / F.ebitda[1], fwdEv27 = evCoreNow / F.ebitda[0], fwdEvSep = evCoreNow / sep(F.ebitda), ttmEv = evCoreNow / opBy[2026];
module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, CL, ASOF, ASOF_TXT, FROM, FROM_TXT, SH, SH0, SH1, DIL, n0, n1, n2, pc, pc1, pc2, half, medOf, pct, SA, yr, QS, Q1, qq, price, shares, mcap, sep, SEGK, segSum,
  opBy, bsBy, evRows, evKept, OWN, OWN21, OWN_POST, OWN_PRE, POST_FROM, evTroughFy, evByFy, evNow, q26, netDebt26, evCoreNow, fwdEvNow, fwdEv27, fwdEvSep, ttmEv, fyOf, FCCB_CARRY };
Object.assign(module.exports, require('./GMRAIRPORT.ctx2')(module.exports, { peersAsOf, buyAt, sellAt, ratingFor, fs, path }));
