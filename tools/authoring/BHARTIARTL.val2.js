// Bharti Airtel: own forward EV/EBITDA with Indus Towers stripped out (lead's decision, 04-Dec-2026). Required by BHARTIARTL.val.js.
// Same weekly series as ownFwdEv (Apr-2021 to the as-of date; forward = next full fiscal year; EV = market value + borrowings incl.
// leases and spectrum/AGR dues + minorities at book - cash - investments at the last published year-end), but from Apr-2023 (the
// first dates whose forward year contains consolidated Indus EBITDA) Indus is taken out of both sides:
//   EBITDA: less Indus's contribution to consolidated EBITDA (FY25: Q3FY25 x 43/92 days + Q4FY25 of Indus operating profit x 0.611;
//           FY26: segment EBITDA Rs18,375 cr less eliminations Rs7,493 cr = Rs10,882 cr, i.e. 0.611 of Indus's own Rs17,813 cr;
//           FY27-28E: our passive-infrastructure segment plus eliminations).
//   EV:     less the market value of Airtel's Indus stake (47.95% before the Nov-2024 buyback, 50.0% to Mar-2026, 51.26% after);
//           at year-ends when Indus was consolidated (Mar-25 on), also less Indus's net debt and its outside holders' share of Indus
//           book equity (the minority interest at book); at Mar-24 (associate) add back the stake's book value inside investments.
// Before Apr-2023 Indus was an associate outside EBITDA; its stake value (~5% of EV) stays in those years. Bharti Hexacom is India
// mobile and stays in. Airtel Africa cannot be stripped (its price history is not in our data): it is consolidated throughout and
// trades at a lower multiple than India, so it biases the median DOWN.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..'), ASOF = '2026-09-30';
const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const pct = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const lastFy = d => { const y = +d.slice(0, 4); return d >= `${y}-05-30` ? y : y - 1; };
const yrMap = (t, row) => Object.fromEntries(t.periods.map((p, i) => [p, t.rows[row]?.[i]]).filter(([p]) => /^Mar \d{4}$/.test(p)).map(([p, v]) => [+p.slice(-4), v]));
const schMap = (S, sec, a, b) => Object.fromEntries(Object.entries(S.schedules?.[sec]?.[a]?.[b] || {}).filter(([p]) => /^Mar \d{4}$/.test(p)).map(([p, v]) => [+p.slice(-4), v]));
const RATIO = 10882 / 17813; // Indus EBITDA that survives consolidation (FY26)
const stakeAt = d => (d < '2024-11-19' ? 0.4795 : d < '2026-04-01' ? 0.50 : 0.5126);
const stakeYe = L => (L <= 2024 ? 0.4795 : L === 2025 ? 0.50 : 0.51);

function ownFwdEvCore(M, from = '2021-04-01', to = ASOF) {
  const B = scr('BHARTIARTL'), I = scr('INDUSTOWER');
  const bpl = B.tables['profit-loss'], bbs = B.tables['balance-sheet'], ipl = I.tables['profit-loss'], ibs = I.tables['balance-sheet'];
  const E = yrMap(bpl, 'Operating Profit'), eps = yrMap(bpl, 'EPS in Rs'), pfe = schMap(B, 'profit-loss', 'Net Profit', 'Profit for EPS');
  const F = M.forecast.F; F.years.forEach((y, i) => (E[2000 + +y.slice(2, 4)] = F.ebitda[i]));
  const bor = yrMap(bbs, 'Borrowings'), inv = yrMap(bbs, 'Investments'), cash = schMap(B, 'balance-sheet', 'Other Assets', 'Cash Equivalents'), nci = schMap(B, 'balance-sheet', 'Other Liabilities', 'Non controlling int');
  const iEps = yrMap(ipl, 'EPS in Rs'), iPfe = schMap(I, 'profit-loss', 'Net Profit', 'Profit for EPS'), iNp = yrMap(ipl, 'Net Profit');
  const iBor = yrMap(ibs, 'Borrowings'), iInv = yrMap(ibs, 'Investments'), iCash = schMap(I, 'balance-sheet', 'Other Assets', 'Cash Equivalents'), iEq = yrMap(ibs, 'Equity Capital'), iRes = yrMap(ibs, 'Reserves');
  const iq = I.tables.quarters, iqOp = p => iq.rows['Operating Profit'][iq.periods.indexOf(p)];
  const contrib = { 2025: ((iqOp('Dec 2024') || 0) * 43 / 92 + (iqOp('Mar 2025') || 0)) * RATIO, 2026: 10882 };
  F.years.forEach((y, i) => { const k = 2000 + +y.slice(2, 4); if (k > 2026) contrib[k] = F.seg.pas.adjEbitda[i] + F.seg.elim.adjEbitda[i]; });
  const iPx = Object.fromEntries(I.charts.price.Price.map(([d, p]) => [d, p]));
  const iPrice = d => { if (iPx[d] != null) return iPx[d]; const k = Object.keys(iPx).filter(x => x <= d).pop(); return iPx[k]; };
  const iShares = L => (iPfe[L] ?? iNp[L]) / iEps[L];
  const rows = B.charts.price.Price.filter(([d]) => d >= from && d <= to).map(([d, px]) => {
    const fy = fyOf(d), L = lastFy(d), sh = pfe[L] / eps[L];
    const ev = px * sh + (bor[L] || 0) + (nci[L] || 0) - (cash[L] || 0) - (inv[L] || 0);
    if (d < '2023-04-01') return [d, fy, ev / E[fy], ev / E[fy]];
    const mvStake = stakeAt(d) * iPrice(d) * iShares(L);
    const iNw = (iEq[L] || 0) + (iRes[L] || 0);
    const adj = L >= 2025 ? (iBor[L] - (iCash[L] || 0) - (iInv[L] || 0)) + (1 - stakeYe(L)) * iNw : -stakeYe(L) * iNw;
    return [d, fy, (ev - mvStake - adj) / (E[fy] - (contrib[fy] || 0)), ev / E[fy]];
  }).filter(r => E[r[1]] > 0 && isFinite(r[2]));
  const v = rows.map(r => r[2]), all = rows.map(r => r[3]);
  return { med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), n: rows.length, medUnstripped: pct(all, 0.5), p25Unstripped: pct(all, 0.25), last: rows.at(-1), series: rows.map(r => [r[0], Math.round(r[2] * 100) / 100]), contrib };
}

module.exports = { ownFwdEvCore, RATIO };
if (require.main === module) {
  const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BHARTIARTL.json'), 'utf8'));
  const o = ownFwdEvCore(M);
  console.log('core med', o.med.toFixed(2), 'p25', o.p25.toFixed(2), 'p75', o.p75.toFixed(2), 'n', o.n, '| unstripped', o.medUnstripped.toFixed(2), o.p25Unstripped.toFixed(2), '| last', JSON.stringify(o.last), 'contrib', JSON.stringify(Object.fromEntries(Object.entries(o.contrib).map(([k, x]) => [k, Math.round(x)]))));
}
