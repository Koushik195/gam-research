// Tata Communications initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
// Primary method: EV/EBITDA on Sep-28E, as the street values the stock (MOSL 9x data Sep-28E; JM 10.5x data Sep-28E; Nuvama
//   and ICICI Sec SOTP on FY28E EV/EBITDA). The street splits data vs voice/others; our own price history cannot be split,
//   so we use the stock's own CONSOLIDATED one-year-forward EV/EBITDA (house practice, as INDUSTOWER and the BHARTIARTL group
//   cross-check) and show the street-style SOTP as a sensitivity. EV = price × 28.50 cr shares + Screener borrowings incl.
//   lease liabilities − cash − all investments (incl. the 26% STT GDC India associate at book), at the latest published
//   year-end balance sheet (results by ~end-April); forward EBITDA = next full year's company EBITDA (Screener operating
//   profit; our FY27E/FY28E for recent dates), on every weekly close since Apr-2021 plus the 30-Sep-2026 NSE close.
//   Trough rule (§4) on forward EBITDA: none (EBITDA ₹4,200-4,800 cr every year). Regime check (1-Dec decision): the
//   Kaleyra acquisition (Oct-2023) lifted the multiple to ~13-14x in FY24 and it fell back; post-Apr-2024 and last-12-month
//   windows are sensitivity rows.
// Sector move: telecom set from BHARTIARTL.ctx.js (BHARTIARTL, INDUSTOWER, RAILTEL; Tata Comm itself excluded; IDEA excluded
//   as distorted; BHARTIHEXA sensitivity only): EV/EBITDA at the 30-Sep close vs five-year medians, median −7.6%.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buildLines } = require('./TATACOMM.lines');
// Copied (not required) from the top of BHARTIARTL.ctx.js (set 03-Dec-2026) so this report does not run Bharti's code.
const TELECOM_SET = {
  set: ['BHARTIARTL', 'INDUSTOWER', 'TATACOMM', 'RAILTEL'],
  excluded: { IDEA: 'Distorted: losses except a one-off Q4FY26 AGR write-back gain; EV moved by government dues relief/equity conversion' },
  sensitivityOnly: { BHARTIHEXA: 'Listed 12-Apr-2024: no five-year history' },
  widenedWith: { RAILTEL: "Exchange industry 'Telecom - Services' (thin-peer rule: only INDUSTOWER and TATACOMM usable otherwise)" },
};
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TATACOMM', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TATACOMM.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'TATACOMM', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', POST = '2024-04-01', L12 = '2025-10-01';
const SH = 28.5; // 28,50,00,000 shares, unchanged since 2002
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

// 0) business-line build must sum to the model (single-segment engine)
const BL = buildLines(AS);
F.years.forEach((y, i) => {
  if (Math.abs(BL.sales[i] - F.sales[i]) > 2 || Math.abs(BL.eb[i] - F.ebitda[i]) > 2) throw new Error(`TATACOMM business-line build ≠ model in ${y} (run TATACOMM.val.js, rebuild)`);
});

// 1) EBITDA history (Screener operating profit = company EBITDA) and year-end balance sheets
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], sbs = S.schedules['balance-sheet'], snp = S.schedules['profit-loss']['Net Profit'];
const cashS = sbs['Other Assets']['Cash Equivalents'], leaseS = sbs.Borrowings['Lease Liabilities'];
const ebBy = {}, bsBy = {}, epsAdj = {}, epsRep = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { const y = +p.slice(-4); ebBy[y] = pl.rows['Operating Profit'][i]; epsRep[y] = pl.rows['EPS in Rs'][i]; epsAdj[y] = snp['Profit for PE'][p] / SH; } });
F.years.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); ebBy[fy] = F.ebitda[i]; epsAdj[fy] = F.eps[i]; epsRep[fy] = F.eps[i]; });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') bsBy[+p.slice(-4)] = { debt: bs.rows.Borrowings[i], lease: leaseS[p] || 0, inv: bs.rows.Investments[i], cash: cashS[p] }; });

// 2) Own one-year-forward EV/EBITDA since Apr-2021 (every weekly close + the 30-Sep close)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsAt = d => bsBy[Math.max(2021, d.slice(5) >= '05-01' ? +d.slice(0, 4) : +d.slice(0, 4) - 1)];
const trough = (by, fy) => { const pk = Math.max(by[fy - 1], by[fy - 2], by[fy - 3]); return !(by[fy] > 0) || by[fy] < 0.5 * pk; };
const weekly = S.charts.price.Price.filter(([d]) => d >= FROM && d < ASOF).concat([[ASOF, CL.TATACOMM]]);
const evRows = weekly.map(([d, p]) => { const q = bsAt(d), fy = fyOf(d), ev = p * SH + q.debt - q.cash - q.inv; return { d, fy, p, ev, m: ev / ebBy[fy], t: trough(ebBy, fy) }; });
const evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evKept.length };
const OWN_POST = pct(evKept.filter(r => r.d >= POST).map(r => r.m), 0.5), OWN_PRE = pct(evKept.filter(r => r.d < POST).map(r => r.m), 0.5);
const OWN_12M = pct(evKept.filter(r => r.d >= L12).map(r => r.m), 0.5);
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByYr = Object.fromEntries([...new Set(evRows.map(r => r.d.slice(0, 4)))].map(y => [y, medOf(evRows.filter(r => r.d.slice(0, 4) === y).map(r => r.m))]));
const evNow = evRows[evRows.length - 1];
const q26 = bsBy[2026], netDebt26 = q26.debt - q26.cash - q26.inv;
const evCoreNow = mcap + netDebt26, fwdEvNow = evCoreNow / F.ebitda[1], fwdEv27 = evCoreNow / F.ebitda[0], fwdEvSep = evCoreNow / sep(F.ebitda);

// 3) Sector move: telecom set (BHARTIARTL.ctx.js), EV/EBITDA and P/E at the 30-Sep close vs five-year medians
const SET = TELECOM_SET.set.filter(s => s !== 'TATACOMM'), EXCL = Object.keys(TELECOM_SET.excluded), SENS_ONLY = Object.keys(TELECOM_SET.sensitivityOnly);
const ALL = ['TATACOMM', ...SET, ...EXCL, ...SENS_ONLY];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const med5 = (sym, ch, k, from = '2021-09-30') => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const EVMED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'evEbitda', 'EV Multiple')]));
const PEMED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'pe', 'Price to Earning')]));
const evMove = Object.fromEntries(ALL.map(s => [s, P[s]?.evEbitda && EVMED5[s] ? (P[s].evEbitda / EVMED5[s] - 1) * 100 : null]));
const peMove = Object.fromEntries(ALL.map(s => [s, P[s]?.pe > 0 && PEMED5[s] ? (P[s].pe / PEMED5[s] - 1) * 100 : null]));
const mvOf = (list, mv = evMove) => medOf(list.map(s => mv[s]).filter(v => v != null));
const sectorMv = mvOf(SET), k = 1 + sectorMv / 100;
const MV_POST = -21.1, MV_12M = -13.0; // set's EV/EBITDA move vs its own median since 1-Apr-2024 / 1-Oct-2025 (sector-factor.js --from, ex-Tata Comm)
const SENSMV = { infra: mvOf(['BHARTIARTL', 'INDUSTOWER']), withIdea: mvOf([...SET, 'IDEA']), pe: mvOf(SET, peMove) };
const shortName = s => ({ INDUSTOWER: 'Indus Towers', BHARTIARTL: 'Bharti Airtel', TATACOMM: 'Tata Communications', RAILTEL: 'RailTel', IDEA: 'Vodafone Idea', BHARTIHEXA: 'Bharti Hexacom' }[s] || s);

// 4) Multiples (nearest half-turn); P/E cross-check on EPS before exceptional items (Screener 'Profit for PE' ÷ 28.5 cr)
const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
const FM = forwardMedian('TATACOMM', M);
const peRows = weekly.map(([d, p]) => ({ d, fy: fyOf(d), m: p / epsAdj[fyOf(d)], mRep: p / epsRep[fyOf(d)], t: trough(epsAdj, fyOf(d)), tRep: trough(epsRep, fyOf(d)) }));
const peKept = peRows.filter(r => !r.t), peTroughFy = [...new Set(peRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const PEOWN = { med: pct(peKept.map(r => r.m), 0.5), p25: pct(peKept.map(r => r.m), 0.25), n: peKept.length, rep: pct(peRows.filter(r => !r.tRep).map(r => r.mRep), 0.5) };
const kPe = 1 + SENSMV.pe / 100, PEMULT = { base: half(PEOWN.med * kPe), bull: Math.max(half(PEOWN.med * kPe), half(PEOWN.med)), bear: half(PEOWN.p25 * kPe) };

// Valuation outputs, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const ebSep = sep(F.ebitda), tSep = sep(F.treasury), epsSep = sep(F.eps);
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp)), POSTQ1 = ST.filter(s => s.date >= '2026-07-22'), medPost = POSTQ1.length ? medOf(POSTQ1.map(s => s.tp)) : null;
const fwdPe = price / F.eps[1];
const atMult = (m, eb = ebSep) => Math.round((eb * m + tSep) / shares / 5) * 5;
// Street-style SOTP on our numbers (MOSL multiples): data (core + digital) 9x, voice + subsidiaries 4x, STT stake at MOSL's
// ₹8,000 cr less its ₹1,247 cr cost already inside our investments (proxy for its book value), plus net debt at Sep-28E.
const lineSep = key => sep(BL.ebitda[key]);
const SOTP = { data: lineSep('core') + lineSep('digital'), other: lineSep('voice') + lineSep('subsRE'), stt: 8000 - C.fy26.stt.standaloneCost };
SOTP.value = Math.round((SOTP.data * 9 + SOTP.other * 4 + SOTP.stt + tSep) / shares / 5) * 5;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, POST, L12, SH, n0, n1, pc, pc1, half, medOf, pct, SA, yr, QS, Q1, price, shares, mcap, sep, BL,
  ebBy, bsBy, epsAdj, epsRep, evRows, evKept, OWN, OWN_POST, OWN_PRE, OWN_12M, evTroughFy, evByYr, evNow, netDebt26, q26, evCoreNow, fwdEvNow, fwdEv27, fwdEvSep,
  SET, EXCL, SENS_ONLY, PEERS, P, EVMED5, PEMED5, evMove, peMove, sectorMv, k, MV_POST, MV_12M, SENSMV, shortName, MULT, FM, peRows, PEOWN, peTroughFy, kPe, PEMULT,
  BM, mv, ebSep, tSep, epsSep, rating, buyBelow, sellAbove, ST, medTp, POSTQ1, medPost, fwdPe, atMult, SOTP };
