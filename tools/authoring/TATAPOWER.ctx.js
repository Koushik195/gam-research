// Tata Power initiation: shared context for the Part B files and TATAPOWER.val.js (as of 30-Sep-2026).
// ===== METHOD ======================================================================================================
// Primary: sum of the parts on EV/EBITDA, the street's method (MOSL, PL, ICICI Securities, Nuvama, JM: SOTP; the
//   renewables part, the largest, on EV/EBITDA at 12-13x FY28E in the two notes read in full).
// Every operating cluster (thermal, coal & hydro; renewables; T&D; others) is valued at 100% on the same multiple:
//   Tata Power's own ONE-YEAR-FORWARD EV/EBITDA median on every weekly close since 1-APR-2021 × the nine other Power
//   peers' five-year EV/EBITDA move (0.00%), nearest half-turn. No cluster has its own listed history, so each follows
//   the company's own median (house rule). EV = price × shares + borrowings + minorities − cash − investments at the
//   latest published March balance sheet (switch on 30-May); EBITDA = next full year's Screener operating profit
//   (before other income, regulatory income, JV share and exceptional items; our FY27E/FY28E for dates from Apr-2025).
//   Cluster EBITDA is reported with other income and regulatory income inside, so the SOTP takes them out at the same
//   multiple (the unallocated part): the valued EBITDA is on the basis the multiple was measured on.
//   Trough rule: none (EBITDA rose every year). Turnaround rule: not applicable. No regime break (7.7-14.5x).
// Then: less net debt at Sep-27E (investments, incl. JVs, at book), plus pumped storage / Bhutan hydro under
//   construction at book, less minorities at Mar-26 book (all clusters are valued at 100%; consistent with the EV
//   definition the multiple is measured on; at-value deduction is a sensitivity).
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TATAPOWER', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TATAPOWER.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'TATAPOWER', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', RR = '2023-07-01', L12 = '2025-10-01', F5 = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const pc2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
const half = x => Math.round(x * 2) / 2;
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, QS = SG.quarterly, Q1 = QS[QS.length - 1], Q1P = QS[0], A25 = SA[0], A26 = SA[1];
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const segE = k => F.seg[k].adjEbitda, segR = k => F.seg[k].revenue;

// 1) Own one-year-forward EV/EBITDA (weekly closes, Screener operating profit)
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'];
const opBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const cashS = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'], nciS = S.schedules['balance-sheet']['Other Liabilities']['Non controlling int'];
const bsBy = {};
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') { const y = +p.slice(-4); bsBy[y] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p], nci: nciS[p] || 0, bv: bs.rows['Equity Capital'][i] + bs.rows.Reserves[i], sh: 319.53 }; } });
const fyOf = d => { const m = +d.slice(5, 7), y = +d.slice(0, 4); return m >= 4 ? y + 2 : y + 1; };
const bsAt = d => bsBy[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const best3 = fy => Math.max(...[1, 2, 3].map(k => opBy[fy - k] ?? -Infinity));
const trough = fy => !(opBy[fy] > 0) || opBy[fy] < 0.5 * best3(fy);
const priceW = [...S.charts.price.Price.filter(([d]) => d >= FROM && d < ASOF), [ASOF, price]];
const evOf = (d, p) => { const q = bsAt(d); return p * q.sh + q.debt + q.nci - q.cash - q.inv; };
const rowsFrom = from => priceW.filter(([d]) => d >= from).map(([d, p]) => { const fy = fyOf(d); return { d, fy, p, ev: evOf(d, p), m: evOf(d, p) / opBy[fy], t: trough(fy) }; });
const stats = rows => { const v = rows.filter(r => !r.t).map(r => r.m); return { med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), n: v.length, min: Math.min(...v), max: Math.max(...v) }; };
const evRows = rowsFrom(FROM), OWN = stats(evRows);
if (evRows.some(r => r.t)) throw new Error('TATAPOWER: trough year inside the window: re-check the rule');
const OWNRR = stats(rowsFrom(RR)), OWN12 = stats(rowsFrom(L12));
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: opBy[fy], n: evRows.filter(r => r.fy === fy).length }]));
const evByCal = Object.fromEntries([...new Set(evRows.map(r => r.d.slice(0, 4)))].map(y => [y, medOf(evRows.filter(r => r.d.startsWith(y)).map(r => r.m))]));
const q26 = bsBy[2026], netDebt26 = q26.debt - q26.cash - q26.inv, NCI = q26.nci;
const evNow = mcap + netDebt26 + NCI, fwdEvNow = evNow / F.ebitda[1], fwdEv27 = evNow / F.ebitda[0];

// 2) Sector move: the nine other Power peers, now vs their own medians
const SET = D.peers.set.filter(s => s !== 'TATAPOWER');
const PEERS = peersAsOf(SET, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const medFrom = (sym, ch, k, from) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const moveOf = (metric, from) => Object.fromEntries(SET.map(s => { const cur = metric === 'ev' ? P[s]?.evEbitda : P[s]?.pe, md = metric === 'ev' ? medFrom(s, 'evEbitda', 'EV Multiple', from) : medFrom(s, 'pe', 'Price to Earning', from); return [s, cur && md ? { cur, md, mv: Math.round((cur / md - 1) * 1000) / 10 } : null]; }));
const mvMed = o => medOf(Object.values(o).filter(Boolean).map(x => x.mv));
const EVMV = moveOf('ev', F5), PEMV = moveOf('pe', F5), EVMVRR = moveOf('ev', RR), EVMV12 = moveOf('ev', L12), EVMV21 = moveOf('ev', FROM);
const sectorMv = mvMed(EVMV), k = 1 + sectorMv / 100;
const SENSMV = { pe5: mvMed(PEMV), rr: mvMed(EVMVRR), l12: mvMed(EVMV12), apr21: mvMed(EVMV21) };
if (Math.abs(sectorMv - 0) > 0.05) console.warn(`TATAPOWER: EV/EBITDA factor ${sectorMv.toFixed(2)}% differs from the brief's 0.00%`);
if (Math.abs(SENSMV.pe5 - -5.40) > 0.05) console.warn(`TATAPOWER: P/E factor ${SENSMV.pe5.toFixed(2)}% differs from the brief's −5.40%`);
const shortName = s => ({ NTPC: 'NTPC', POWERGRID: 'Power Grid', TATAPOWER: 'Tata Power', JSWENERGY: 'JSW Energy', NHPC: 'NHPC', TORNTPOWER: 'Torrent Power', NLCINDIA: 'NLC India', SJVN: 'SJVN', CESC: 'CESC', NAVA: 'Nava' }[s] || s);
const OWNMV = { cur: peersAsOf(['TATAPOWER'], ASOF)[0], evMed: medFrom('TATAPOWER', 'evEbitda', 'EV Multiple', F5), peMed: medFrom('TATAPOWER', 'pe', 'Price to Earning', F5) };

// 3) Multiple: own median × factor, nearest half-turn
const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, RR, L12, F5, n0, n1, n2, pc, pc1, pc2, half, medOf, pct, SA, QS, Q1, Q1P, A25, A26, price, shares, mcap, sep,
  segE, segR, opBy, bsBy, fyOf, evRows, OWN, OWNRR, OWN12, evByFy, evByCal, netDebt26, NCI, evNow, fwdEvNow, fwdEv27, priceW,
  SET, PEERS, P, EVMV, PEMV, EVMVRR, EVMV12, sectorMv, k, SENSMV, shortName, OWNMV, MULT, ratingFor, buyAt, sellAt };
Object.assign(module.exports, require('./TATAPOWER.ctx2')(module.exports));
