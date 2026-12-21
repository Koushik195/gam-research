// Nava Ltd: own one-year-forward multiples since Apr-2021 and the sector factors (PLAYBOOK §4, §7c; 1-Dec decision).
//   EV/EBITDA (the SOTP's metric): EV = price × shares + borrowings (incl. leases) + minorities − cash − investments at the
//     latest published March balance sheet (results public by ~30-May); EBITDA = the next full year's EBITDA before other
//     income and before ECL movements on the ZESCO receivable (FY22 provision ₹322.27 cr added back; write-backs FY24
//     ₹194.58 cr, FY25 ₹144.94 cr, FY26 ₹137.13 cr removed); our FY27E/FY28E for recent dates. Every weekly close.
//     Shares on the split-adjusted basis of Screener's prices: 29.045 cr in FY22 (weighted; the 2021 open-market buyback
//     ended Sep-2021), 29.020 cr to the Mar-2025 tender buyback, 28.300 cr after it (settled ~19-Mar-2025).
//   P/E (cross-check): forward EPS to owners before material one-offs (table EPSA below); reported EPS as sensitivity.
//   Trough rule (on each metric): none inside the window. Turnaround rule: not applicable (EPS never loss/near-zero:
//     FY21 ₹13.5, FY22 ₹17.8 reported / ₹25.8 before one-offs). The 2023-25 re-rating (ZESCO award Dec-2022, Maamba
//     debt-free Mar-2024, arrears collected) is a regime break in the multiple: the base uses the full window as written
//     (1-Dec decision); the window from 1-Apr-2024 with the peers' same-window move is a sensitivity row.
//   Factors: the nine other Power names (Nava excluded), current vs median since 30-Sep-2021 (sector-factor.js: P/E
//     −6.40%, EV/EBITDA −1.50%).
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const rawS = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NAVA.json'), 'utf8'));
const S = rawS('NAVA'), A = M.annual, F = M.forecast.F;
const ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', RERATE = '2024-04-01';
const SET = ['NTPC', 'POWERGRID', 'TATAPOWER', 'JSWENERGY', 'NHPC', 'TORNTPOWER', 'NLCINDIA', 'SJVN', 'CESC'];
const half = x => Math.round(x * 2) / 2;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stats = v => ({ med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), n: v.length, min: Math.min(...v), max: Math.max(...v) });
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);
const yrL = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const price = M.price.last, shares = F.shares;
const sharesAt = d => (d < '2022-04-01' ? 29.0452 : d < '2025-03-20' ? 29.0201 : 28.3001);

// EBITDA before other income and ECL movements, by fiscal year (ECL: + = provision charged, − = write-back)
const ECL = { 2022: 322.27, 2024: -194.58, 2025: -144.94, 2026: -137.13 };
const OP = {};
A.labels.forEach((l, i) => { OP[yrL(l)] = A.ebitda[i] + (ECL[yrL(l)] || 0); });
F.years.forEach((y, i) => { OP[yrL(y)] = F.ebitda[i]; });
const best3 = (X, fy) => Math.max(...[1, 2, 3].map(k => X[fy - k] ?? -Infinity));
const trough = (X, fy) => !(X[fy] > 0) || X[fy] < 0.5 * best3(X, fy);

// Balance sheets (March, published by ~30-May)
const bs = S.tables['balance-sheet'], sch = S.schedules['balance-sheet'];
const bsBy = {};
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') { const y = +p.slice(-4); bsBy[y] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: sch['Other Assets']['Cash Equivalents'][p] || 0, nci: sch['Other Liabilities']['Non controlling int'][p] || 0 }; } });
const bsAt = d => bsBy[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const netDebtAt = d => { const q = bsAt(d); return q.debt + q.nci - q.cash - q.inv; };
const evOf = (d, p) => p * sharesAt(d) + netDebtAt(d);
const priceW = S.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF);
const evRowsFrom = from => priceW.filter(([d]) => d >= from).map(([d, p]) => { const fy = fyOf(d), ev = evOf(d, p); return { d, fy, p, ev, m: ev / OP[fy], t: trough(OP, fy) }; });
const evRows = evRowsFrom(FROM);
if (evRows.some(r => r.t)) throw new Error('NAVA.mult: EBITDA trough year inside the window: re-check the rule');
const OWN = stats(evRows.map(r => r.m)), OWNRR = stats(evRowsFrom(RERATE).map(r => r.m));
const evByFy = [...new Set(evRows.map(r => r.fy))].map(fy => { const v = evRows.filter(r => r.fy === fy).map(r => r.m); return { fy: `FY${String(fy - 1).slice(2)}`, fwd: `FY${String(fy).slice(2)}`, med: medI(v), n: v.length, eb: OP[fy] }; });
const netDebt26 = netDebtAt(ASOF);
const evNow = price * shares + netDebt26, fwdEvNow = evNow / F.ebitda[1];

// Sector factors: the nine peers, current vs median over a window (Screener charts; exchange close)
const P = Object.fromEntries(peersAsOf([...SET, 'NAVA'], ASOF).map(p => [p.symbol, p]));
const medFrom = (s, ch, key, from) => medI((rawS(s).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const moveRows = (from, set = SET) => set.map(s => { const me = medFrom(s, 'evEbitda', 'EV Multiple', from), mp = medFrom(s, 'pe', 'Price to Earning', from);
  return { s, ev: P[s].evEbitda, medEv: me, mvEv: (P[s].evEbitda / me - 1) * 100, pe: P[s].pe, medPe: mp, mvPe: (P[s].pe / mp - 1) * 100 }; });
const MV5 = moveRows(W5), MVRR = moveRows(RERATE), SELF5 = moveRows(W5, ['NAVA'])[0];
const r2 = x => Math.round(x * 100) / 100;
const FAC = { ev: r2(medI(MV5.map(r => +r.mvEv.toFixed(1)))), pe: r2(medI(MV5.map(r => +r.mvPe.toFixed(1)))), evRR: r2(medI(MVRR.map(r => +r.mvEv.toFixed(1)))), peRR: r2(medI(MVRR.map(r => +r.mvPe.toFixed(1)))) };
const k = f => 1 + f / 100;
const MULT = { base: half(OWN.med * k(FAC.ev)), bull: half(OWN.p75 * k(FAC.ev)), bear: half(OWN.p25 * k(FAC.ev)) };
const MULTRR = half(OWNRR.med * k(FAC.evRR));

// P/E cross-check on EPS to owners before material one-offs (₹ cr after tax and minorities; + = added back).
// MEL items at 65% (untaxed to FY25: tax holiday; FY26 power taxed at 15%); Indian items at 100% less 25.17% tax.
const ONEOFF = {
  2022: { pat: 517.70, sh: 29.0452, items: [['ECL provision on ZESCO receivables (MEL)', 322.27 * 0.65], ['Kwacha restatement loss, exceptional (MEL)', 63.07 * 0.65], ['Tax on the kwacha restatement (MEL)', 41.87 * 0.65], ['Litigation provision', 31.2 * 0.7483], ['Gain on forward contracts', -94.22 * 0.7483]] },
  2023: { pat: 927.67, sh: 29.0201, items: [['Exchange gain (MEL)', -100.4 * 0.65], ['Gain on forward contracts', -41.82 * 0.7483], ['Gain on sale of assets', -11.14 * 0.7483], ['Tax credit on currency translation (MEL)', -65.67 * 0.65]] },
  2024: { pat: 943.73, sh: 29.0201, items: [['ECL write-back (MEL)', -194.58 * 0.65], ['Insurance claim, exceptional (MEL, FY21 event)', -115.8 * 0.65], ['Exchange gain (MEL)', -27.68 * 0.65], ['Loss on forward contracts', 11.71 * 0.7483], ['Tax on currency translation (MEL)', 2.91 * 0.65]] },
  2025: { pat: 1091.48, sh: 29.0043, items: [['ECL write-back (MEL)', -144.94 * 0.65], ['Exchange gain (MEL)', -14.32 * 0.65], ['Tax credit on currency translation (MEL)', -62.5 * 0.65]] },
  2026: { pat: 786.67, sh: 28.3001, items: [['ECL write-back (MEL)', -137.13 * 0.65 * 0.85], ['Exchange gain (MEL)', -15.76 * 0.65 * 0.85], ['Gain on property sales (MEL)', -23.73 * 0.65 * 0.85], ['Impairment (healthcare)', 13.76], ['Deferred tax on kwacha appreciation (MEL, US$29.9 m)', 261.79 * 0.65]] },
};
const EPSA = {}, EPSR = {}, PATA = {};
A.labels.forEach((l, i) => { EPSR[yrL(l)] = A.eps[i]; EPSA[yrL(l)] = A.eps[i]; });
for (const [y, o] of Object.entries(ONEOFF)) { PATA[y] = o.pat + o.items.reduce((s, [, v]) => s + v, 0); EPSA[y] = PATA[y] / o.sh; }
F.years.forEach((y, i) => { EPSA[yrL(y)] = F.eps[i]; EPSR[yrL(y)] = F.eps[i]; });
if ([2023, 2024, 2025, 2026, 2027, 2028].some(fy => trough(EPSA, fy))) throw new Error('NAVA.mult: EPS trough inside the window');
const peRowsFrom = (from, E = EPSA) => priceW.filter(([d]) => d >= from).map(([d, p]) => p / E[fyOf(d)]);
const PEOWN = stats(peRowsFrom(FROM)), PEREP = stats(peRowsFrom(FROM, EPSR)), PERR = stats(peRowsFrom(RERATE));
const PEMULT = { base: half(PEOWN.med * k(FAC.pe)), bull: half(PEOWN.p75 * k(FAC.pe)), bear: half(PEOWN.p25 * k(FAC.pe)) };

module.exports = { M, S, ASOF, FROM, W5, RERATE, SET, half, medI, pct, stats, fyOf, price, shares, sharesAt, ECL, OP, bsBy, netDebt26, evNow, fwdEvNow,
  evRows, OWN, OWNRR, evByFy, P, MV5, MVRR, SELF5, FAC, k, MULT, MULTRR, ONEOFF, EPSA, EPSR, PATA, PEOWN, PEREP, PERR, PEMULT };

if (require.main === module) {
  const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
  console.log('OP', JSON.stringify(Object.fromEntries(Object.entries(OP).filter(([y]) => y >= 2021).map(([y, v]) => [y, Math.round(v)]))));
  console.log('OWN EV/EBITDA', JSON.stringify(Object.fromEntries(Object.entries(OWN).map(([a, b]) => [a, f2(b)]))), 'RR', f2(OWNRR.med), f2(OWNRR.p25), f2(OWNRR.p75), 'n', OWNRR.n);
  console.log('byFy', evByFy.map(r => `${r.fy}→${r.fwd} ${f1(r.med)}x (${r.n}, EB ${Math.round(r.eb)})`).join(' | '));
  console.log('now EV', Math.round(evNow), 'fwd FY28E', f1(fwdEvNow), 'netDebt26', Math.round(netDebt26), 'FAC', JSON.stringify(FAC), 'MULT', JSON.stringify(MULT), 'MULTRR', MULTRR);
  console.log('MV5', MV5.map(r => `${r.s} ${f1(r.ev)}/${f1(r.medEv)} ${f1(r.mvEv)} | PE ${f1(r.pe)}/${f1(r.medPe)} ${f1(r.mvPe)}`).join('\n    '), '\n  SELF', f1(SELF5.mvEv), f1(SELF5.mvPe));
  console.log('EPSA', JSON.stringify(Object.fromEntries(Object.entries(EPSA).filter(([y]) => y >= 2022).map(([y, v]) => [y, f2(v)]))));
  console.log('PE', f2(PEOWN.med), f2(PEOWN.p25), f2(PEOWN.p75), 'rep', f2(PEREP.med), 'RR', f2(PERR.med), 'PEMULT', JSON.stringify(PEMULT));
}
