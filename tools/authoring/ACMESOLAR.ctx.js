// ACME Solar Holdings initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== METHOD (recent-listing rule, PLAYBOOK §7c; templates NTPCGREEN, ADANIGREEN, ADANIENSOL for the QIP) =========
// Primary method: EV/EBITDA less net debt, the way the street values ACME (HSBC 11.7x core FY28E, net-debt adjusted;
//   Motilal Oswal 11x FY28E core + 6x merchant BESS; Antique 10.5x FY28E; HDFC Securities 9x FY28E; ICICI Securities
//   9x locked-in EBITDA; Nuvama n.d.; Dolat DCF). Screener operating EBITDA (before other income) on Sep-28E
//   (½ FY28E + ½ FY29E) × one derived multiple, less net debt at Sep-27E (borrowings incl. leases + capital creditors
//   − cash − investments), plus the June-2026 QIP cash (not in the Mar-26 balance sheet the engine starts from).
// Multiple: own ONE-YEAR-FORWARD EV/EBITDA on every weekly close FROM 1-JAN-2025 (listed 13-Nov-2024; IPO months
//   skipped). EV = price × shares in issue (60.597 cr to 3-Jun-2026; 70.615 cr after the 4-Jun QIP; 70.687 cr after the
//   18-Jun ESOP-trust allotment) + borrowings + minorities + capital creditors − cash − investments, at the latest
//   published balance sheet (FY results public by ~30-May); from 4-Jun-2026 the QIP's ₹2,772 cr of net cash is added
//   to cash, so the issue does not move EV. Jan-May 2025 points use the Mar-25 balance sheet, the first after the IPO
//   (alternative in EVALT: Mar-24 plus the IPO cash). Forward EBITDA = Screener FY26 actual, then our FY27E / FY28E.
//   Trough rule (forward EBITDA below half the best of the prior three years): none. Turnaround rule: no break.
// Sector move: the ten Power names' EV/EBITDA now vs their median over the SAME window (sector-factor.js --from
//   2025-01-01: −8.05%). Base = own median × (1 + move); bull/bear = own 75th/25th percentile × (1 + move); half-turn.
//   Sensitivities: five-year outside-the-set factor (−0.75%), the renewables pair (NTPCGREEN, ADANIGREEN, same window),
//   later windows (last 12 months; FY28-forward only), street multiples on our EBITDA.
// P/E cross-check: own forward P/E since 1-Jan-2025 on the house sampling (every fifth weekly close) × the ten names'
//   same-window P/E move (−12.70%), on Sep-28E EPS; per-date share counts; FY26 EPS before one-offs.
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { SHARES_ASOF, SHARES_PREQIP, QIP } = require('./ACMESOLAR.patch');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ACMESOLAR', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ACMESOLAR.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'ACMESOLAR', 'screener.json'), 'utf8'));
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
if (Math.abs(shares - SHARES_ASOF) > 0.0001) throw new Error(`ACMESOLAR: engine shares ${shares} (patch not applied?)`);
const sharesOn = d => (d < QIP.date ? SHARES_PREQIP : d < '2026-06-18' ? 70.6150694 : SHARES_ASOF);
const QIPNET = QIP.netCr;
if (Math.abs((AS.valuation.parts.find(p => /QIP/.test(p.name))?.adj?.base || 0) - QIPNET) > 0.5) throw new Error('ACMESOLAR: QIP part differs from the patch');

// 1) Capacity build vs the model's segment (contracted generation by vintage + BESS)
const CB = AS.capBuild, EX = CB.existing, VT = CB.vintages, BE = CB.bess;
const bld = F.years.map((y, i) => {
  const exMu = EX.mw * EX.muPerMw[i], exRev = exMu * EX.revPerKwh[i] / 10;
  const vint = VT.map((v, k) => (k > i ? null : { fy: v.fy, mw: v.addMw, w: k === i ? v.firstYearWeight : 1, mu: v.addMw * (k === i ? v.firstYearWeight : 1) * v.muPerMw, rate: v.revPerKwh })).filter(Boolean);
  vint.forEach(v => (v.rev = v.mu * v.rate / 10));
  const newRev = vint.reduce((s, v) => s + v.rev, 0), newMu = vint.reduce((s, v) => s + v.mu, 0);
  const reRev = exRev + newRev, rev = reRev + BE.revenue[i], reEb = reRev * CB.reMarginPct[i] / 100, bEb = BE.revenue[i] * BE.marginPct[i] / 100;
  const endMw = EX.mw + VT.slice(0, i + 1).reduce((s, v) => s + v.addMw, 0);
  return { y, exMu, exRev, vint, newRev, newMu, mu: exMu + newMu, reRev, bRev: BE.revenue[i], rev, reEb, bEb, eb: reEb + bEb, endMw, addMw: VT[i].addMw, mwh: BE.endMwh[i], bShare: BE.revenue[i] / rev * 100 };
});
bld.forEach((r, i) => {
  if (Math.abs(F.seg.re.revenue[i] / r.rev - 1) > 0.0005) throw new Error(`ACMESOLAR build check failed ${r.y}: model revenue ${n0(F.seg.re.revenue[i])} vs build ${n0(r.rev)}`);
  if (Math.abs(F.ebitda[i] / r.eb - 1) > 0.0005) throw new Error(`ACMESOLAR build check failed ${r.y}: model EBITDA ${n0(F.ebitda[i])} vs build ${n0(r.eb)}`);
});

// 2) Claims and balance-sheet items (Screener consolidated; capital creditors from the AR)
const CC = { 2025: 119.46, 2026: 527.08 };
if (Math.abs(AS.otherTreasury.base + Math.round(CC[2026])) > 0.5) throw new Error('ACMESOLAR: otherTreasury must be minus the Mar-26 capital creditors');
const bs = S.tables['balance-sheet'], cashS = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'], nciS = S.schedules['balance-sheet']['Other Liabilities']['Non controlling int'];
const bsBy = {};
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') { const y = +p.slice(-4); bsBy[y] = { y, debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p] || 0, nci: nciS[p] || 0, cc: CC[y] || 0 }; } });
const q26 = bsBy[2026], netDebt26 = q26.debt + q26.cc - q26.cash - q26.inv;
const base0 = F.treasury[0] - (F.fcf[0] + F.otherIncome[0] * (1 - AS.taxRate[0] / 100) - F.dividends[0]);
if (Math.abs(-netDebt26 - base0) > 1) throw new Error(`ACMESOLAR: Mar-26 net debt ${netDebt26} differs from the engine base ${-base0}`);
const ndPostQip = netDebt26 - QIPNET; // pro forma Mar-26 net debt after the QIP cash

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, n0, n1, n2, pc, pc1, pc2, half, medOf, pct, SA, yr, A26, QS, Q1,
  price, shares, mcap, sep, ix, sharesOn, QIP, QIPNET, SHARES_PREQIP, CB, bld, CC, bsBy, q26, netDebt26, ndPostQip, peersAsOf, forwardMedian, buyAt, sellAt, ratingFor };
Object.assign(module.exports, require('./ACMESOLAR.ctx2'));
