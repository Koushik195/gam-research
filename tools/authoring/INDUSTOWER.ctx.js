// Indus Towers initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
// Primary method: EV/EBITDA, as the street values Indus (Nomura 7.5x FY28E; MOSL DCF framed as 6.4x Sep-28E pre-Ind AS
//   EV/EBITDA; HDFC Sec quotes FY28E EV/EBITDA). We stay on the reported (post-Ind AS 116) basis throughout: EBITDA =
//   Screener operating profit (company EBITDA before lease rentals, less CSR) and EV INCLUDES lease liabilities
//   (Screener borrowings incl. leases − cash and bank − investments). Value = Sep-28E EBITDA × multiple + net cash incl.
//   leases at Sep-28E (engine evEbitda method), ÷ 263.85 cr shares.
// Multiple: own ONE-YEAR-FORWARD EV/EBITDA since Apr-2021 (merged Indus from Nov-2020) on every weekly close plus the
//   30-Sep-2026 NSE close. EV = price × shares (269.48 cr before the Aug-2024 buyback of 5.68 cr shares, 263.80 cr after)
//   + borrowings incl. leases − cash − investments at the latest published year-end balance sheet (results by ~30-Apr);
//   forward EBITDA = next full year's EBITDA BEFORE Vodafone Idea provisions/write-backs (house practice for one-offs:
//   FY23 +₹5,308 cr provision, FY25 −₹5,077 cr write-back, FY22/FY24/FY26 small write-backs), our FY27E/FY28E for recent
//   dates. Reported-EBITDA median shown as a sensitivity. Trough rule (§4) applied to forward EBITDA: none on either basis
//   (FY23 reported ₹9,669 cr > half of FY22's ₹14,901 cr).
// Sector move: telecom set from BHARTIARTL.ctx.js (BHARTIARTL, TATACOMM, RAILTEL; Indus itself excluded; IDEA excluded as
//   distorted; BHARTIHEXA sensitivity only): EV/EBITDA at the 30-Sep close vs five-year medians, median −7.8%.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
// Copied (not required) from the top of BHARTIARTL.ctx.js (set 03-Dec-2026) so this report does not run Bharti's code.
const TELECOM_SET = {
  set: ['BHARTIARTL', 'INDUSTOWER', 'TATACOMM', 'RAILTEL'],
  excluded: { IDEA: 'Distorted: losses except a one-off Q4FY26 AGR write-back gain; EV moved by government dues relief/equity conversion' },
  sensitivityOnly: { BHARTIHEXA: 'Listed 12-Apr-2024: no five-year history' },
  widenedWith: { RAILTEL: "Exchange industry 'Telecom - Services' (thin-peer rule: only INDUSTOWER and TATACOMM usable otherwise)" },
};
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'INDUSTOWER', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'INDUSTOWER.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'INDUSTOWER', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', POST = '2024-04-01';
const SH_OLD = 269.4843, SH_NEW = 263.8075, BUYBACK_DATE = '2024-08-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), QS = SG.quarterly, Q1 = QS[QS.length - 1];
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ix = fy => F.years.indexOf(fy);

// 1) EBITDA history: reported (Screener) and before Vi provisions / write-backs (allowances, net; + = charge)
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], sbs = S.schedules['balance-sheet'];
const cashS = sbs['Other Assets']['Cash Equivalents'], leaseS = sbs.Borrowings['Lease Liabilities'];
const repBy = {}, adjBy = {}, bsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) repBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
Object.assign(adjBy, repBy);
SA.forEach(a => { adjBy[2000 + +a.fy.slice(2)] = a.ebitdaAdj; });
F.years.forEach((y, i) => { repBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; adjBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') bsBy[+p.slice(-4)] = { debt: bs.rows.Borrowings[i], lease: leaseS[p] || 0, inv: bs.rows.Investments[i], cash: cashS[p] }; });

// 2) Own one-year-forward EV/EBITDA since Apr-2021 (every weekly close + the 30-Sep close)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsAt = d => bsBy[Math.max(2021, d.slice(5) >= '05-01' ? +d.slice(0, 4) : +d.slice(0, 4) - 1)];
const shAt = d => (d >= BUYBACK_DATE ? SH_NEW : SH_OLD);
const trough = (by, fy) => { const pk = Math.max(by[fy - 1], by[fy - 2], by[fy - 3]); return !(by[fy] > 0) || by[fy] < 0.5 * pk; };
const weekly = S.charts.price.Price.filter(([d]) => d >= FROM && d < ASOF).concat([[ASOF, CL.INDUSTOWER]]);
const evRows = weekly.map(([d, p]) => { const q = bsAt(d), fy = fyOf(d), ev = p * shAt(d) + q.debt - q.cash - q.inv; return { d, fy, p, ev, m: ev / adjBy[fy], mRep: ev / repBy[fy], t: trough(adjBy, fy), tRep: trough(repBy, fy) }; });
const evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evKept.length, rep: pct(evRows.filter(r => !r.tRep).map(r => r.mRep), 0.5) };
const OWN_POST = pct(evKept.filter(r => r.d >= POST).map(r => r.m), 0.5), OWN_PRE = pct(evKept.filter(r => r.d < POST).map(r => r.m), 0.5);
const OWN_12M = pct(evKept.filter(r => r.d >= '2025-10-01').map(r => r.m), 0.5);
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))], evTroughRep = [...new Set(evRows.filter(r => r.tRep).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: adjBy[fy], rep: repBy[fy], n: evRows.filter(r => r.fy === fy).length }]));
const evNow = evRows[evRows.length - 1];
const q26 = bsBy[2026], netDebt26 = q26.debt - q26.cash - q26.inv, netCashExLease26 = q26.cash + q26.inv - (q26.debt - q26.lease);
const evCoreNow = mcap + netDebt26, fwdEvNow = evCoreNow / F.ebitda[1], fwdEv27 = evCoreNow / F.ebitda[0], fwdEvSep = evCoreNow / sep(F.ebitda);

// 3) Sector move: telecom set (BHARTIARTL.ctx.js), EV/EBITDA and P/E at the 30-Sep close vs five-year medians
const SET = TELECOM_SET.set.filter(s => s !== 'INDUSTOWER'), EXCL = Object.keys(TELECOM_SET.excluded), SENS_ONLY = Object.keys(TELECOM_SET.sensitivityOnly);
const ALL = ['INDUSTOWER', ...SET, ...EXCL, ...SENS_ONLY];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const med5 = (sym, ch, k, from = '2021-09-30') => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const EVMED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'evEbitda', 'EV Multiple')]));
const PEMED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'pe', 'Price to Earning')]));
const evMove = Object.fromEntries(ALL.map(s => [s, P[s]?.evEbitda && EVMED5[s] ? (P[s].evEbitda / EVMED5[s] - 1) * 100 : null]));
const peMove = Object.fromEntries(ALL.map(s => [s, P[s]?.pe > 0 && PEMED5[s] ? (P[s].pe / PEMED5[s] - 1) * 100 : null]));
const mvOf = (list, mv = evMove) => medOf(list.map(s => mv[s]).filter(v => v != null));
const sectorMv = mvOf(SET), k = 1 + sectorMv / 100;
const SENSMV = { telcos: mvOf(['BHARTIARTL', 'TATACOMM']), withIdea: mvOf([...SET, 'IDEA']), pe: mvOf(SET, peMove) };
const shortName = s => ({ INDUSTOWER: 'Indus Towers', BHARTIARTL: 'Bharti Airtel', TATACOMM: 'Tata Communications', RAILTEL: 'RailTel', IDEA: 'Vodafone Idea', BHARTIHEXA: 'Bharti Hexacom' }[s] || s);

// 4) Multiples (nearest half-turn); P/E cross-check (house forwardMedian on reported EPS; EPS before allowances in ctx)
const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
const FM = forwardMedian('INDUSTOWER', M);
const epsAdj = {}; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsAdj[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
SA.forEach(a => { epsAdj[2000 + +a.fy.slice(2)] = a.epsAdj; }); F.years.forEach((y, i) => { epsAdj[2000 + +y.slice(2, 4)] = F.eps[i]; });
const peRows = weekly.map(([d, p]) => ({ d, fy: fyOf(d), m: p / epsAdj[fyOf(d)], t: trough(epsAdj, fyOf(d)) })), peKept = peRows.filter(r => !r.t);
const PEOWN = { med: pct(peKept.map(r => r.m), 0.5), p25: pct(peKept.map(r => r.m), 0.25), n: peKept.length };
const kPe = 1 + SENSMV.pe / 100, PEMULT = { base: half(PEOWN.med * kPe), bull: Math.max(half(PEOWN.med * kPe), half(PEOWN.med)), bear: half(PEOWN.p25 * kPe) };

// Valuation outputs, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const ebSep = sep(F.ebitda), tSep = sep(F.treasury), epsSep = sep(F.eps);
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp)), POSTQ1 = ST.filter(s => s.date >= '2026-07-27'), medPost = POSTQ1.length ? medOf(POSTQ1.map(s => s.tp)) : null;
const fwdPe = price / F.eps[1];
const atMult = (m, eb = ebSep) => Math.round((eb * m + tSep) / shares / 5) * 5;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, POST, SH_OLD, SH_NEW, n0, n1, pc, pc1, half, medOf, pct, SA, yr, QS, Q1, price, shares, mcap, sep, ix,
  repBy, adjBy, bsBy, evRows, evKept, OWN, OWN_POST, OWN_PRE, OWN_12M, evTroughFy, evTroughRep, evByFy, evNow, netDebt26, netCashExLease26, q26, evCoreNow, fwdEvNow, fwdEv27, fwdEvSep,
  SET, EXCL, SENS_ONLY, PEERS, P, EVMED5, PEMED5, evMove, peMove, sectorMv, k, SENSMV, shortName, MULT, FM, epsAdj, PEOWN, kPe, PEMULT,
  BM, mv, ebSep, tSep, epsSep, rating, buyBelow, sellAbove, ST, medTp, POSTQ1, medPost, fwdPe, atMult };
