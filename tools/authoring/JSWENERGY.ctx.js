// JSW Energy initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== METHOD (Power peer set settled 14-Dec, PLAYBOOK §7c; templates ADANIPOWER, ADANIGREEN, ADANIENSOL) =========
// Primary method: EV/EBITDA, the way the street values JSW Energy (Jefferies 15x FY28E; PL 12-15x, HDFC Sec 11-12x and
//   MOFSL 9.5-12.5x FY28E by segment; ICICI Sec SoTP): Screener operating EBITDA (before other income) by segment on
//   Sep-28E (½ FY28E + ½ FY29E) × one derived multiple, less net debt at Sep-27E and minorities (Mar-26 book), plus the
//   May-2026 QIP cash (not in the Mar-26 base), less the promoter warrants (treasury method).
// Multiple: own ONE-YEAR-FORWARD EV/EBITDA on every weekly close FROM 1-APR-2021. EV = price × shares + borrowings +
//   minorities (book) + warrants (from 21-Jan-2026: 4.76 cr × max(0, price − ₹393.75 still payable)) − cash −
//   investments (incl. the JSW Steel shares), at the latest published balance sheet (FY results public by ~30-May);
//   equity issued after that balance sheet (QIP Apr-2024, preferential issue Jan-2026, QIP May-2026) adds its shares
//   and its cash until the next balance sheet includes them. EBITDA = next full year (actual; our FY27E/FY28E).
//   Trough rule (forward EBITDA below half the best of the prior three years): none. Turnaround rule: does not apply.
//   Structural break: the 2023-2025 acquisitions (Mytrah, KSK Mahanadi, O2 Power) tripled EBITDA; per the 1-Dec-2026
//   decision the base stays on the rule as written and the post-break window (since Apr-2025) is a sensitivity row.
// Sector move: the ten-name Power set excl. JSW Energy, EV/EBITDA now vs five-year median (0.00%, = sector-factor.js).
//   Base = own median × (1 + move); bull/bear = own 75th/25th percentile × (1 + move); nearest half-turn.
// P/E cross-check: own forward P/E since Apr-2021 on EPS before one-offs (exceptional items and the FY26 deferred-tax
//   assets on past losses removed) × the five-year P/E move (−6.40%).
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JSWENERGY', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JSWENERGY.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'JSWENERGY', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const pc2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), QS = SG.quarterly, Q1 = QS[QS.length - 1], Q0 = QS[0];
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ia = f => A.labels.indexOf(f), at = (k, f) => A[k][ia(f)];

// 1) Capacity build vs the model's segments
const PB = AS.powerBuild, T = PB.thermal, H = PB.hydro, W = PB.windSolar, O = PB.others;
['thermal', 're', 'oth'].forEach(k => { const src = k === 'thermal' ? T : k === 're' ? PB.re : O; F.years.forEach((y, i) => {
  const m = F.seg[k]; if (Math.abs(m.revenue[i] / src.revenue[i] - 1) > 0.002 || Math.abs(m.adjEbitda[i] / src.ebitda[i] - 1) > 0.002) throw new Error(`JSWENERGY build check failed ${k} ${y}: model ${n0(m.revenue[i])}/${n0(m.adjEbitda[i])} vs build ${n0(src.revenue[i])}/${n0(src.ebitda[i])}`); }); });

// 2) Claims and cash outside the Mar-26 base
const NCI = 2826, QIP = 4000, WAR = { from: '2026-01-21', n: 4.7619047, strike: 525, due: 393.75, cashIn: 1875 };
const warAdj = eq => (eq / shares > WAR.strike ? (WAR.cashIn * shares - eq * WAR.n) / (shares + WAR.n) : 0); // treasury method

// 3) Own one-year-forward EV/EBITDA (weekly closes)
const ebBy = {};
A.labels.forEach((l, i) => { if (/^FY\d\d$/.test(l)) ebBy[2000 + +l.slice(2)] = A.ebitda[i]; });
F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const bs = S.tables['balance-sheet'], cashS = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'], nciS = S.schedules['balance-sheet']['Other Liabilities']['Non controlling int'];
const bsBy = {};
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') { const y = +p.slice(-4); bsBy[y] = { y, debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p] || 0, nci: nciS[p] || 0, sh: bs.rows['Equity Capital'][i] / 10 }; } });
const ISS = [{ d: '2024-04-10', sh: 10.3092783, cash: 5000, by: 2025, what: 'QIP Apr-2024 at ₹485' }, { d: '2026-01-21', sh: 0.9523809, cash: 1125, by: 2026, what: 'preferential shares + 25% of warrants' }, { d: '2026-05-25', sh: 7.6190476, cash: QIP, by: 2027, what: 'QIP May-2026 at ₹525' }];
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsY = d => (d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
const best3 = fy => Math.max(...[1, 2, 3].map(k => ebBy[fy - k] ?? -Infinity));
const troughEb = fy => !(ebBy[fy] > 0) || ebBy[fy] < 0.5 * best3(fy);
const priceW = S.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF);
if (priceW[priceW.length - 1][0] < ASOF) priceW.push([ASOF, price]);
const evOf = (d, p) => { const y = bsY(d), q = bsBy[y]; let sh = q.sh, cash = q.cash; for (const s of ISS) if (d >= s.d && y < s.by) { sh += s.sh; cash += s.cash; }
  const w = d >= WAR.from ? WAR.n * Math.max(0, p - WAR.due) : 0; return p * sh + q.debt + q.nci + w - cash - q.inv; };
const rowsFrom = from => priceW.filter(([d]) => d >= from).map(([d, p]) => { const fy = fyOf(d), ev = evOf(d, p); return { d, fy, p, ev, m: ev / ebBy[fy], t: troughEb(fy) }; });
const stats = rows => { const v = rows.filter(r => !r.t).map(r => r.m); return { med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), n: v.length, min: Math.min(...v), max: Math.max(...v) }; };
const evRows = rowsFrom(FROM), OWN = stats(evRows), evNow = evRows[evRows.length - 1];
if (evRows.some(r => r.t)) throw new Error('JSWENERGY: trough year inside the window: re-check the rule');
const W8 = { post: '2025-04-01', a23: '2023-04-01', ltm: '2025-10-01' };
const OWNW = Object.fromEntries(Object.entries(W8).map(([k, f]) => [k, stats(rowsFrom(f))]));
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: ebBy[fy], n: evRows.filter(r => r.fy === fy).length }]));
const q26 = bsBy[2026], netDebt26 = q26.debt - q26.cash - q26.inv;
const evCoreNow = mcap + netDebt26 - QIP + NCI + WAR.n * Math.max(0, price - WAR.due);
const fwdEv27 = evCoreNow / F.ebitda[0], fwdEvNow = evCoreNow / F.ebitda[1], fwdEvSep = evCoreNow / sep(F.ebitda);

// 4) Sector move: the ten peers excl. JSW Energy, current vs five-year median (and the sensitivity windows)
const SET = D.peers.set, PSET = SET.filter(s => s !== 'JSWENERGY');
const PEERS = peersAsOf(PSET, ASOF), P = Object.fromEntries(peersAsOf(SET, ASOF).map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const medFrom = (sym, ch, k, from) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const moveOf = (metric, from, set = SET) => Object.fromEntries(set.map(s => { const cur = metric === 'ev' ? P[s]?.evEbitda : P[s]?.pe, md = metric === 'ev' ? medFrom(s, 'evEbitda', 'EV Multiple', from) : medFrom(s, 'pe', 'Price to Earning', from); return [s, cur && md ? { cur, md: +md.toFixed(1), mv: +((cur / +md.toFixed(1) - 1) * 100).toFixed(1) } : null]; })); // rounded as sector-factor.js
const mvMed = o => medOf(PSET.map(s => o[s]).filter(Boolean).map(x => x.mv));
const EVMV = moveOf('ev', '2021-09-30'), PEMV = moveOf('pe', '2021-09-30');
const EVMVW = Object.fromEntries(Object.entries(W8).map(([kk, f]) => [kk, moveOf('ev', f)]));
const sectorMv = mvMed(EVMV), k = 1 + sectorMv / 100;
const SENSMV = { pe5: mvMed(PEMV), ...Object.fromEntries(Object.entries(EVMVW).map(([kk, o]) => [kk, mvMed(o)])) };
if (Math.abs(sectorMv) > 0.01 || Math.abs(SENSMV.pe5 + 6.4) > 0.01) throw new Error(`JSWENERGY: factors ${sectorMv} / ${SENSMV.pe5} differ from sector-factor.js (0.00% / −6.40%)`);
const shortName = s => ({ NTPC: 'NTPC', POWERGRID: 'Power Grid', TATAPOWER: 'Tata Power', JSWENERGY: 'JSW Energy', NHPC: 'NHPC', TORNTPOWER: 'Torrent Power', NLCINDIA: 'NLC India', SJVN: 'SJVN', CESC: 'CESC', NAVA: 'Nava' }[s] || s);

// 5) Multiples (nearest half-turn); own P/E on EPS before one-offs
const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
const epsAdj = { 2022: 1693 / 164.0, 2023: 1302 / 164.1, 2024: 1657 / 164.1, 2025: 1785 / 174.78, 2026: (2198 - 1016) / 175.73 };
F.years.forEach((y, i) => { epsAdj[2000 + +y.slice(2, 4)] = F.eps[i]; });
const peRows = priceW.map(([d, p]) => ({ d, fy: fyOf(d), m: p / epsAdj[fyOf(d)] }));
const PEOWN = stats(peRows), kpe = 1 + SENSMV.pe5 / 100;
const PEMULT = { base: half(PEOWN.med * kpe), bull: half(PEOWN.p75 * kpe), bear: half(PEOWN.p25 * kpe) };

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, n0, n1, n2, pc, pc1, pc2, half, medOf, pct, SA, yr, QS, Q1, Q0, price, shares, mcap, sep, ia, at,
  PB, T, H, W, O, NCI, QIP, WAR, warAdj, ebBy, bsBy, ISS, evRows, OWN, W8, OWNW, evByFy, evNow, netDebt26, evCoreNow, fwdEv27, fwdEvNow, fwdEvSep,
  SET, PSET, PEERS, P, EVMV, PEMV, EVMVW, sectorMv, k, kpe, SENSMV, shortName, MULT, epsAdj, peRows, PEOWN, PEMULT };
Object.assign(module.exports, require('./JSWENERGY.ctx2')(module.exports));
