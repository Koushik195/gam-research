// Adani Energy Solutions initiation: shared context for the Part B files and ADANIENSOL.val.js (as of 30-Sep-2026).
// ===== METHOD ======================================================================================================
// Primary: sum of the parts on EV/EBITDA, the street's method (Jefferies 22x ex-trading + 5x trading, Sep-28E; JM 15x/13x
//   transmission/smart metering FY28E; PL 22x transmission, 10x smart meters, 4.0x P/BV distribution, 20x P/E ESP).
// Core parts (transmission, distribution, smart metering, others): AESL's own ONE-YEAR-FORWARD EV/EBITDA median on every
//   weekly close since 1-APR-2021 × the ten Power peers' five-year EV/EBITDA move (−0.75%), nearest half-turn. The own
//   history is group-level (no segment history exists); trading EBITDA was ₹12-84 cr a year before FY27, so the history
//   is in effect the core businesses'. EV = price × shares + borrowings + minorities − cash − investments at the latest
//   published March balance sheet (switch on 30-May); EBITDA = next full year's operating EBITDA (Screener basis, which
//   includes SCA margins and is before other income and exceptional items; our FY27E/FY28E for recent dates).
//   Trough rule: none (EBITDA rose every year). Turnaround rule: not applicable. Regime break (1-Dec decision): 30-80x
//   before the Jan-2023 short-seller report, 13-22x since; published on the rule, post-break window as a sensitivity.
// ESP (no own history): PTC India's median EV/EBITDA since Apr-2021 (Screener, trailing; the listed power trader) × the
//   same Power factor. Bull/bear = 75th/25th percentiles × factor.
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ADANIENSOL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ADANIENSOL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'ADANIENSOL', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', POST = '2023-04-01', L12 = '2025-10-01', F5 = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const pc2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
const half = x => Math.round(x * 2) / 2;
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, QS = SG.quarterly, Q1 = QS[QS.length - 1], Q1P = QS[0];
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ix = fy => F.years.indexOf(fy);
const segE = k => F.seg[k].adjEbitda, segR = k => F.seg[k].revenue;
const CORE = ['trans', 'dist', 'sm', 'oth'];
const coreE = F.years.map((_, i) => CORE.reduce((s, k) => s + segE(k)[i], 0));

// 1) Own one-year-forward EV/EBITDA (weekly closes)
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'];
const opBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const totBy = { ...opBy }; // incl. other income (company 'total EBITDA' basis): sensitivity
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) totBy[+p.slice(-4)] += S.schedules['profit-loss']['Other Income']['Other income normal'][p] || 0; });
F.years.forEach((y, i) => { totBy[2000 + +y.slice(2, 4)] = F.ebitda[i] + F.otherIncome[i]; });
const cashS = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'], nciS = S.schedules['balance-sheet']['Other Liabilities']['Non controlling int'];
const bsBy = {};
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') { const y = +p.slice(-4); bsBy[y] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p], nci: nciS[p] || 0, sh: bs.rows['Equity Capital'][i] / 10 }; } });
const fyOf = d => { const m = +d.slice(5, 7), y = +d.slice(0, 4); return m >= 4 ? y + 2 : y + 1; };
const bsAt = d => bsBy[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const best3 = fy => Math.max(...[1, 2, 3].map(k => opBy[fy - k] ?? -Infinity));
const trough = fy => !(opBy[fy] > 0) || opBy[fy] < 0.5 * best3(fy);
const priceW = S.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF);
const evOf = (d, p) => { const q = bsAt(d); return p * q.sh + q.debt + q.nci - q.cash - q.inv; };
const rowsFrom = (from, eb = opBy) => priceW.filter(([d]) => d >= from).map(([d, p]) => { const fy = fyOf(d); return { d, fy, p, ev: evOf(d, p), m: evOf(d, p) / eb[fy], t: trough(fy) }; });
const stats = rows => { const v = rows.filter(r => !r.t).map(r => r.m); return { med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), n: v.length, min: Math.min(...v), max: Math.max(...v) }; };
const evRows = rowsFrom(FROM), OWN = stats(evRows);
if (evRows.some(r => r.t)) throw new Error('ADANIENSOL: trough year inside the window: re-check the rule');
const OWNPOST = stats(rowsFrom(POST)), OWN12 = stats(rowsFrom(L12)), OWNTOT = stats(rowsFrom(FROM, totBy)), OWNPRE = stats(evRows.filter(r => r.d < '2023-01-24'));
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: opBy[fy], n: evRows.filter(r => r.fy === fy).length }]));
const q26 = bsBy[2026], netDebt26 = q26.debt - q26.cash - q26.inv, NCI = q26.nci, QIP = 3500;
const evNow = mcap + netDebt26 + NCI - QIP, fwdEvNow = evNow / F.ebitda[1], fwdEvSep = evNow / sep(F.ebitda), fwdEv27 = evNow / F.ebitda[0];

// 2) Sector move: the ten Power peers, now vs their medians (five-year, own window, post-break, 12 months)
const SET = D.peers.set;
const PEERS = peersAsOf(SET, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const medFrom = (sym, ch, k, from) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const moveOf = (metric, from) => Object.fromEntries(SET.map(s => { const cur = metric === 'ev' ? P[s]?.evEbitda : P[s]?.pe, md = metric === 'ev' ? medFrom(s, 'evEbitda', 'EV Multiple', from) : medFrom(s, 'pe', 'Price to Earning', from); return [s, cur && md ? { cur, md, mv: Math.round((cur / md - 1) * 1000) / 10 } : null]; }));
const mvMed = o => medOf(Object.values(o).filter(Boolean).map(x => x.mv));
const EVMV = moveOf('ev', F5), PEMV = moveOf('pe', F5), EVMVPOST = moveOf('ev', POST), EVMV12 = moveOf('ev', L12), EVMV21 = moveOf('ev', FROM);
const sectorMv = mvMed(EVMV), k = 1 + sectorMv / 100;
const SENSMV = { pe5: mvMed(PEMV), post: mvMed(EVMVPOST), l12: mvMed(EVMV12), apr21: mvMed(EVMV21), pg: EVMV.POWERGRID.mv };
if (Math.abs(sectorMv - -0.75) > 0.05) console.warn(`ADANIENSOL: EV/EBITDA factor ${sectorMv.toFixed(2)}% differs from the brief's −0.75%`);
if (Math.abs(SENSMV.pe5 - -5.90) > 0.05) console.warn(`ADANIENSOL: P/E factor ${SENSMV.pe5.toFixed(2)}% differs from the brief's −5.90%`);
const shortName = s => ({ NTPC: 'NTPC', POWERGRID: 'Power Grid', TATAPOWER: 'Tata Power', JSWENERGY: 'JSW Energy', NHPC: 'NHPC', TORNTPOWER: 'Torrent Power', NLCINDIA: 'NLC India', SJVN: 'SJVN', CESC: 'CESC', NAVA: 'Nava' }[s] || s);

// 3) Multiples: core (own) and ESP (PTC India), nearest half-turn
const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
const ptcV = ser('PTC', 'evEbitda', 'EV Multiple').filter(([d, x]) => d >= FROM && d <= ASOF && x > 0).map(x => x[1]);
const PTC = { med: pct(ptcV, 0.5), p25: pct(ptcV, 0.25), p75: pct(ptcV, 0.75), n: ptcV.length, now: peersAsOf(['PTC'], ASOF)[0].evEbitda };
const EMULT = { base: half(PTC.med * k), bull: half(PTC.p75 * k), bear: half(PTC.p25 * k) };

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, POST, L12, F5, n0, n1, n2, pc, pc1, pc2, half, medOf, pct, SA, QS, Q1, Q1P, price, shares, mcap, sep, ix,
  segE, segR, CORE, coreE, opBy, totBy, bsBy, fyOf, evRows, OWN, OWNPOST, OWN12, OWNTOT, OWNPRE, evByFy, netDebt26, NCI, QIP, evNow, fwdEvNow, fwdEvSep, fwdEv27,
  SET, PEERS, P, EVMV, PEMV, EVMVPOST, EVMV12, sectorMv, k, SENSMV, shortName, MULT, PTC, EMULT, priceW, CL, ratingFor, buyAt, sellAt };
Object.assign(module.exports, require('./ADANIENSOL.ctx2')(module.exports));
