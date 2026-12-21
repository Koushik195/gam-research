// JSW Infrastructure initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// PEER SET: the ports / infrastructure-asset set at the top of tools/authoring/ADANIPORTS.ctx.js, matched exactly.
//   JSWINFRA is outside that set (listed 3-Oct-2023), so all 13 names are used: ADANIPORTS, GPPL, CONCOR + the settled power
//   set (NTPC, POWERGRID, TATAPOWER, JSWENERGY, NHPC, TORNTPOWER, NLCINDIA, SJVN, CESC, NAVA). GMRAIRPORT stays out (loss years,
//   2024 merger), shown as a sensitivity row. MEASURE: EV/EBITDA (the street's method: four of the five notes that disclose
//   one), each name's trailing EV/EBITDA at the 30-Sep-2026 close vs its own median over OUR window (sector-factor.js --from).
// OWN WINDOW (recent listing, PLAYBOOK 7c): from 1-Jun-2024, the first date with a published post-IPO annual balance sheet
//   (Mar-2024, public by end-May-2024); the IPO months (Oct-2023 to May-2024) are skipped. Every weekly close + the 30-Sep close.
//   Paired with the set's EV/EBITDA move over the same window. Sensitivity rows: from listing, last 12 months, sub-sets.
// MULTIPLE: own ONE-YEAR-FORWARD EV/EBITDA (EV = price x shares + borrowings incl. leases + minorities - cash - investments,
//   Screener's latest published March balance sheet; forward EBITDA = next full year's Screener operating profit, our FY27E-FY28E
//   for recent dates). QIP-neutral: from the 26-Jun-2026 allotment the 23.0 cr new shares are in market value and the Rs6,555 cr
//   received is added to cash (the Mar-26 balance sheet predates it). Trough rule on EBITDA: no year qualifies.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JSWINFRA', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JSWINFRA.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'JSWINFRA', 'screener.json'), 'utf8')); // unpatched
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2024-06-01', LISTED = '2023-10-03', R12 = '2025-10-01';
const SH = C.shares, QIP_DATE = SH.qipDate, QIP_CASH = SH.qipFresh;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const pc2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), QS = SG.quarterly, Q1 = QS[QS.length - 1];
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const SEGK = AS.segments.map(s => s.key);
const segSum = (field, i) => SEGK.reduce((t, k) => t + F.seg[k][field][i], 0);
[0, 1, 2].forEach(i => { if (Math.abs(segSum('revenue', i) - F.sales[i]) > 1 || Math.abs(segSum('adjEbitda', i) - F.ebitda[i]) > 1) throw new Error('JSWINFRA segment check failed ' + F.years[i]); });
if (Math.abs(shares - SH.postQip) > 0.1) throw new Error(`JSWINFRA share count ${shares} vs ${SH.postQip}`);

// 1) Own one-year-forward EV/EBITDA (every weekly close + the 30-Sep close)
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], sbs = S.schedules['balance-sheet'];
const cashS = sbs['Other Assets']['Cash Equivalents'], nciS = sbs['Other Liabilities']['Non controlling int'];
const pfeS = S.schedules['profit-loss']['Net Profit']['Profit for EPS'];
const opBy = {}, patBy = {}, bsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; patBy[+p.slice(-4)] = pfeS[p]; } });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') bsBy[+p.slice(-4)] = { sh: bs.rows['Equity Capital'][i] / 2, debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p], nci: nciS[p] || 0 }; });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; patBy[2000 + +y.slice(2, 4)] = F.pat[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsYear = d => Math.max(2024, d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1); // Mar-24 is the first post-IPO year-end
const troughEb = fy => { const pk = Math.max(...[1, 2, 3].map(k => opBy[fy - k] || 0)); return !(opBy[fy] > 0) || opBy[fy] < 0.5 * pk; };
const allWeekly = S.charts.price.Price.filter(([d]) => d < ASOF).concat([[ASOF, CL.JSWINFRA]]);
const capAt = (d, p) => { const q = bsBy[bsYear(d)], post = d >= QIP_DATE; return { mc: p * (q.sh + (post ? SH.qipShares : 0)), q, extraCash: post ? QIP_CASH : 0 }; };
const evAt = (d, p) => { const { mc, q, extraCash } = capAt(d, p); return mc + q.debt - q.cash - q.inv + q.nci - extraCash; };
const rowsFrom = from => allWeekly.filter(([d]) => d >= from).map(([d, p]) => { const fy = fyOf(d), ev = evAt(d, p); return { d, fy, p, ev, m: ev / opBy[fy], pe: capAt(d, p).mc / patBy[fy], t: troughEb(fy) }; });
const stats = rows => { const k = rows.filter(r => !r.t), v = k.map(r => r.m); return { med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), n: k.length, peMed: pct(k.map(r => r.pe), 0.5), peP25: pct(k.map(r => r.pe), 0.25) }; };
const evRows = rowsFrom(FROM), OWN = stats(evRows), OWN_LIST = stats(rowsFrom('2023-10-06')), OWN_12 = stats(rowsFrom(R12));
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: opBy[fy], n: evRows.filter(r => r.fy === fy).length, trough: troughEb(fy) }]));
const evNow = evRows[evRows.length - 1];
const q26 = bsBy[2026], OT = AS.otherTreasury.base, NCI = q26.nci;
const netDebtNow = q26.debt - q26.cash - q26.inv - OT - QIP_CASH; // Mar-26 balance sheet + the QIP cash (company basis)
const evCoreNow = mcap + netDebtNow + NCI;
const fwdEv27 = evCoreNow / F.ebitda[0], fwdEvNow = evCoreNow / F.ebitda[1], fwdEvSep = evCoreNow / sep(F.ebitda);
const fwdPe = price / F.eps[1], fwdPe27 = price / F.eps[0];
module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, CL, ASOF, ASOF_TXT, FROM, LISTED, R12, SH, QIP_CASH, n0, n1, pc, pc1, pc2, half, medOf, pct, SA, yr, QS, Q1, price, shares, mcap, sep, SEGK, segSum,
  opBy, patBy, evRows, OWN, OWN_LIST, OWN_12, evTroughFy, evByFy, evNow, q26, OT, NCI, netDebtNow, evCoreNow, fwdEv27, fwdEvNow, fwdEvSep, fwdPe, fwdPe27, fyOf, allWeekly };
Object.assign(module.exports, require('./JSWINFRA.ctx2')(module.exports, { peersAsOf, forwardMedian, buyAt, sellAt, ratingFor, fs, path }));
