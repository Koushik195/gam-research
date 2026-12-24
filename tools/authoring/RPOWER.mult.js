// Reliance Power: own one-year-forward multiples since Apr-2021 and the sector factor (PLAYBOOK §4, §7c; 1-Dec decision).
//   EV/EBITDA (primary): EV = price × shares outstanding on the date + borrowings + minorities − cash − investments at the
//     latest published March balance sheet (results public by ~30-May); EBITDA = the next full year's reported operating
//     EBITDA (Screener, before other income); our FY27E/FY28E for recent dates. Every weekly close from 1-Apr-2021.
//     Shares from the AR FY26 share-capital history (preferential issues and warrant conversions, table SH below).
//     VIPL (600 MW Butibori) left the group on 17-Sep-2024 with ₹2,794.34 cr of borrowings and ₹2.78 cr of cash
//     (AR FY26 note 43(a)): for dates that pair the Mar-2024 balance sheet with forward EBITDA that excludes VIPL (FY26),
//     VIPL's net debt is taken out of EV so that EV and EBITDA describe the same plants.
//   Trough rule on forward EBITDA: FY24 (₹1,160 cr < half of FY21's ₹3,575 cr) is a trough year: dates whose forward
//     year is FY24 (Apr-2022 to Mar-2023) are left out. Turnaround rule: not applicable: EBITDA never went to a loss or near
//     zero; EPS losses came from interest, write-offs and impairments below EBITDA (14-Dec note: a dip is not a turnaround).
//   Factor: RPOWER is outside the ten-name Power set (PLAYBOOK §7c: excluded as distorted, losses through most of the
//     window), so the factor is the ten names' EV/EBITDA now vs their medians since 30-Sep-2021: −0.75%
//     (sector-factor.js; reproduced below).
//   P/B (cross-check): price ÷ book per share at the end of the forward year (realised; our FY27E/FY28E), same window.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const rawS = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RPOWER.json'), 'utf8'));
const S = rawS('RPOWER'), A = M.annual, F = M.forecast.F;
const ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', POST = '2024-04-01';
const SET = ['NTPC', 'POWERGRID', 'TATAPOWER', 'JSWENERGY', 'NHPC', 'TORNTPOWER', 'NLCINDIA', 'SJVN', 'CESC', 'NAVA'];
const half = x => Math.round(x * 2) / 2;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stats = v => ({ med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), n: v.length, min: Math.min(...v), max: Math.max(...v) });
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);
const yrL = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const price = M.price.last, shares = F.shares;
// Shares outstanding (crore) after each allotment (AR FY26 share-capital history)
const SH = [['2000-01-01', 280.5], ['2021-07-15', 340.0126], ['2022-12-30', 362.8662], ['2023-01-13', 373.5206], ['2023-09-05', 381.1183], ['2024-03-13', 401.6971], ['2025-05-07', 412.2471], ['2025-05-20', 413.5771]];
const sharesAt = d => SH.filter(([x]) => x <= d).at(-1)[1];
const VIPL = { debt: 2794.34, cash: 2.78, out: '2024-09-17' };

const OP = {};
A.labels.forEach((l, i) => { OP[yrL(l)] = A.ebitda[i]; });
F.years.forEach((y, i) => { OP[yrL(y)] = F.ebitda[i]; });
const best3 = (X, fy) => Math.max(...[1, 2, 3].map(k => X[fy - k] ?? -Infinity));
const trough = (X, fy) => !(X[fy] > 0) || X[fy] < 0.5 * best3(X, fy);

const bs = S.tables['balance-sheet'], sch = S.schedules['balance-sheet'];
const bsBy = {};
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') { const y = +p.slice(-4); bsBy[y] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: sch['Other Assets']['Cash Equivalents'][p] || 0, nci: sch['Other Liabilities']['Non controlling int'][p] || 0, book: bs.rows['Equity Capital'][i] + bs.rows.Reserves[i] }; } });
const bsYear = d => (d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
const netDebtAt = d => { const y = bsYear(d), q = bsBy[y]; let nd = q.debt + q.nci - q.cash - q.inv; if (y <= 2024 && fyOf(d) >= 2026) nd -= VIPL.debt - VIPL.cash; return nd; };
const evOf = (d, p) => p * sharesAt(d) + netDebtAt(d);
const priceW = S.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF);
const evRowsFrom = from => priceW.filter(([d]) => d >= from).map(([d, p]) => { const fy = fyOf(d), ev = evOf(d, p); return { d, fy, p, ev, m: ev / OP[fy], t: trough(OP, fy) }; });
const evAll = evRowsFrom(FROM), evRows = evAll.filter(r => !r.t);
const OWN = stats(evRows.map(r => r.m)), OWNALL = stats(evAll.map(r => r.m)), OWNPOST = stats(evRowsFrom(POST).filter(r => !r.t).map(r => r.m));
const evByFy = [...new Set(evAll.map(r => r.fy))].map(fy => { const v = evAll.filter(r => r.fy === fy).map(r => r.m); return { fy: `FY${String(fy - 2).slice(2)}-${String(fy - 1).slice(2)}`, fwd: `FY${String(fy).slice(2)}`, med: medI(v), n: v.length, eb: OP[fy], trough: trough(OP, fy) }; });
const troughFys = [...new Set(evAll.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const netDebt26 = netDebtAt(ASOF);
const evNow = price * shares + netDebt26, fwdEvNow = evNow / F.ebitda[1], fwdEv27 = evNow / F.ebitda[0];

// P/B (forward book: end of the forward year)
const BK = {};
Object.entries(bsBy).forEach(([y, q]) => { BK[+y] = q.book / sharesAt(`${y}-03-31`); });
F.years.forEach((y, i) => { BK[yrL(y)] = F.bvps[i]; });
const pbRows = priceW.map(([d, p]) => ({ d, m: p / BK[fyOf(d) - 1 + 1] }));
const PBOWN = stats(pbRows.map(r => r.m));

// Sector factor: the ten Power names, current vs median over a window (Screener charts; exchange close)
const P = Object.fromEntries(peersAsOf([...SET, 'RPOWER'], ASOF).map(p => [p.symbol, p]));
const medFrom = (s, ch, key, from) => medI((rawS(s).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const pbNow = s => { const c = rawS(s).charts?.pb?.['Price to book value'] || []; const r = c.filter(([d]) => d <= ASOF).at(-1); return r ? r[1] : null; };
const moveRows = (from, set = SET) => set.map(s => { const me = medFrom(s, 'evEbitda', 'EV Multiple', from), mb = medFrom(s, 'pb', 'Price to book value', from), pb = pbNow(s);
  return { s, ev: P[s].evEbitda, medEv: me, mvEv: (P[s].evEbitda / me - 1) * 100, pb, medPb: mb, mvPb: (pb / mb - 1) * 100 }; });
const MV5 = moveRows(W5), MVPOST = moveRows(POST);
const r2 = x => Math.round(x * 100) / 100;
const FAC = { ev: r2(medI(MV5.map(r => +r.mvEv.toFixed(1)))), pb: r2(medI(MV5.map(r => +r.mvPb.toFixed(1)))), evPost: r2(medI(MVPOST.map(r => +r.mvEv.toFixed(1)))) };
const k = f => 1 + f / 100;
const MULT = { base: half(OWN.med * k(FAC.ev)), bull: half(OWN.p75 * k(FAC.ev)), bear: half(OWN.p25 * k(FAC.ev)) };
const PBMULT = { base: Math.round(PBOWN.med * k(FAC.pb) * 20) / 20, bull: Math.round(PBOWN.p75 * k(FAC.pb) * 20) / 20, bear: Math.round(PBOWN.p25 * k(FAC.pb) * 20) / 20 };

module.exports = { M, S, ASOF, FROM, W5, POST, SET, half, medI, pct, stats, fyOf, price, shares, sharesAt, SH, VIPL, OP, bsBy, netDebt26, evNow, fwdEvNow, fwdEv27,
  evAll, evRows, OWN, OWNALL, OWNPOST, evByFy, troughFys, BK, pbRows, PBOWN, P, MV5, MVPOST, FAC, k, MULT, PBMULT };

if (require.main === module) {
  const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
  console.log('OP', JSON.stringify(Object.fromEntries(Object.entries(OP).filter(([y]) => y >= 2020).map(([y, v]) => [y, Math.round(v)]))));
  console.log('OWN', f2(OWN.med), f2(OWN.p25), f2(OWN.p75), 'n', OWN.n, '| all', f2(OWNALL.med), OWNALL.n, '| post', f2(OWNPOST.med), OWNPOST.n, 'trough', troughFys);
  console.log('byFy', evByFy.map(r => `${r.fy}→${r.fwd} ${f1(r.med)}x (${r.n}, EB ${Math.round(r.eb)}${r.trough ? ' T' : ''})`).join(' | '));
  console.log('now EV', Math.round(evNow), 'nd', Math.round(netDebt26), 'fwd FY27E', f1(fwdEv27), 'FY28E', f1(fwdEvNow), 'FAC', JSON.stringify(FAC), 'MULT', JSON.stringify(MULT));
  console.log('PB own', f2(PBOWN.med), f2(PBOWN.p25), f2(PBOWN.p75), 'PBMULT', JSON.stringify(PBMULT), 'BK', JSON.stringify(Object.fromEntries(Object.entries(BK).map(([a, b]) => [a, f1(b)]))));
  console.log(MV5.map(r => `${r.s} ev ${f1(r.ev)}/${f1(r.medEv)} ${f1(r.mvEv)} pb ${r.pb}/${f2(r.medPb)} ${f1(r.mvPb)}`).join('\n'));
}
