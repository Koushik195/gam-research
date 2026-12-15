// NTPC Green Energy initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== METHOD (recent-listing rule, PLAYBOOK §7c; templates ADANIGREEN, NTPC, POWERGRID) ==========================
// Primary method: EV/EBITDA, the way the street values NGEL (HDFC Securities 14.5x FY29E EBITDA discounted to Mar-28;
//   ICICI Securities 16x on the asset base; Centrum, Ambit, IIFL: method not disclosed). Screener operating EBITDA
//   (before other income; the JV share sits in other income) on Sep-28E (½ FY28E + ½ FY29E) × one derived multiple,
//   less net debt at Sep-27E (borrowings incl. leases + capital creditors − cash − JV equity at book) and minorities.
// Multiple: own ONE-YEAR-FORWARD EV/EBITDA (house convention: the fiscal year after the current one) on every weekly
//   close FROM 1-JAN-2025 (listed 27-Nov-2024; IPO months skipped). EV = price × 842.63 cr shares + borrowings +
//   minorities + capital creditors − cash − investments (JV equity), at the latest published balance sheet (FY results
//   public by ~30-May); the Jan-May 2025 points use the Mar-25 balance sheet, the first after the IPO (the Mar-24 one
//   predates ₹11,780 cr of equity raised in FY25; immaterial to the median, see EVALT). Forward EBITDA = Screener FY26
//   actual, then our FY27E / FY28E. Trough rule (forward EBITDA below half the best of the prior three years): none.
//   Turnaround rule: no break inside the window (EBITDA ₹1,920 cr FY25 → ₹2,461 cr FY26 → FY27E/FY28E).
// Sector move: the ten Power names' EV/EBITDA now vs their median over the SAME window (sector-factor.js --from
//   2025-01-01: −8.05%). Base = own median × (1 + move); bull/bear = own 75th/25th percentile × (1 + move); half-turn.
//   Sensitivities: the five-year outside-the-set factor (−0.75%), the renewables pair (ADANIGREEN, ACMESOLAR, same
//   window), later windows (IPO-premium quarter skipped; last 12 months; FY28-forward only).
// P/E cross-check: own forward P/E since 1-Jan-2025 (forwardMedian, owners' EPS on 842.63 cr shares) × the ten names'
//   same-window P/E move (−12.70%), on Sep-28E EPS.
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NTPCGREEN', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NTPCGREEN.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'NTPCGREEN', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2025-01-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const pc2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
const half = x => Math.round(x * 2) / 2;
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), QS = SG.quarterly, Q1 = QS[QS.length - 1];
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ix = fy => F.years.indexOf(fy);
if (Math.abs(shares - 842.6329669) > 0.001) throw new Error(`NTPCGREEN: engine shares ${shares} (patch not applied?)`);

// 1) Capacity build vs the model's segment
const CB = AS.capBuild, bld = F.years.map((y, i) => ({ y, add: CB.addMw[i], end: CB.endMw[i], avg: CB.avgMw[i], tw: CB.timeWeight[i], mpm: CB.muPerMw[i], rpk: CB.revPerKwh[i], oth: CB.otherOpRevenue[i],
  mu: CB.avgMw[i] * CB.muPerMw[i], mRev: F.seg.re.revenue[i], mE: F.seg.re.adjEbitda[i], cuf: CB.muPerMw[i] / 8.76 * 100, grp: CB.groupEndMw[i], jv: CB.jvAddMw[i] }));
bld.forEach((r, i) => { r.pRev = r.mu * r.rpk / 10; r.rev = r.pRev + r.oth; const prevEnd = i ? CB.endMw[i - 1] : CB.base.consMw;
  if (Math.abs(r.avg - (prevEnd + r.tw * r.add)) > 0.5 || Math.abs(r.end - prevEnd - r.add) > 0.5) throw new Error(`NTPCGREEN capBuild MW check failed ${r.y}`);
  if (Math.abs(r.mRev / r.rev - 1) > 0.002) throw new Error(`NTPCGREEN build check failed ${r.y}: model revenue ${n0(r.mRev)} vs build ${n0(r.rev)}`);
  if (Math.abs(r.grp - r.end - CB.jvBaseMw - CB.jvAddMw.slice(0, i + 1).reduce((s, x) => s + x, 0)) > 0.5 || !(CB.jvBaseMw > 0)) throw new Error(`NTPCGREEN group MW check failed ${r.y}`); });

// 2) Claims and balance-sheet items (Screener consolidated; capital creditors from the AR)
const NCI = 224, CC = { 2025: 3420, 2026: 4937 };
if (Math.abs(AS.otherTreasury.base + CC[2026]) > 0.5) throw new Error('NTPCGREEN: otherTreasury must be minus the Mar-26 capital creditors');
const bs = S.tables['balance-sheet'], cashS = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'], nciS = S.schedules['balance-sheet']['Other Liabilities']['Non controlling int'];
const bsBy = {};
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') { const y = +p.slice(-4); bsBy[y] = { y, debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p] || 0, nci: nciS[p] || 0, cc: CC[y] || 0 }; } });
const q26 = bsBy[2026], netDebt26 = q26.debt + q26.cc - q26.cash - q26.inv;
if (Math.abs(-netDebt26 - (M.forecast.F.treasury[0] - (F.fcf[0] + F.otherIncome[0] * (1 - AS.taxRate[0] / 100))) ) > 1) throw new Error('NTPCGREEN: Mar-26 net debt differs from the engine base');

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, n0, n1, n2, pc, pc1, pc2, half, medOf, pct, SA, yr, A26, QS, Q1,
  price, shares, mcap, sep, ix, CB, bld, NCI, CC, bsBy, q26, netDebt26, peersAsOf, forwardMedian, buyAt, sellAt, ratingFor };
Object.assign(module.exports, require('./NTPCGREEN.ctx2'));
