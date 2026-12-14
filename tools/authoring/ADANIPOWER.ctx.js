// Adani Power initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== METHOD (first Power report, with NTPC; peer set settled 14-Dec, PLAYBOOK §7c) ==============================
// Primary method: EV/EBITDA, the way the street values Adani Power (JM and PL 18x Sep-28E, MOFSL 16x FY29E, IIFL implied
//   20x FY28E, MS 14x FY32E): continuing operating EBITDA (before other income, no prior-period items) on Sep-28E
//   (½ FY28E + ½ FY29E) × one derived multiple, less net debt at Sep-27E, plus the listed 24% JPVL stake at market less
//   20%, less minorities at book.
// Multiple: own ONE-YEAR-FORWARD EV/EBITDA on every weekly close FROM 1-APR-2024 (turnaround rule, FORCEMOT/LTF
//   precedent: continuing EBITDA ₹8,540 cr in FY23 → ₹18,789 cr in FY24 as Godda started (Apr/Jun-2023); FY24 is the first
//   full year at the new level, so the window opens on the next 1 April). EV = price × shares + borrowings + perpetual
//   securities (debt-like, held by promoter entities) + minorities − cash − investments at the latest published balance
//   sheet (FY results public by ~30-May); EBITDA = next full year's continuing operating EBITDA (company basis less
//   continuing other income; our FY27E/FY28E for recent dates). Trough rule on EBITDA (below half the best of the prior
//   three years) checked: none in the window.
// Sector move: the ten-name Power set's EV/EBITDA now vs its median over the SAME window (from 1-Apr-2024); median of
//   the ten. Base = own median × (1 + move); bull/bear = own 75th/25th percentile × (1 + move); nearest half-turn.
//   Sensitivity rows: since-Apr-2021 median × five-year move; since-Apr-2023 × that window's move; reported EBITDA;
//   the street's 16-18x. P/E cross-check: same construction on EPS before one-offs with the same-window P/E move.
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ADANIPOWER', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ADANIPOWER.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'ADANIPOWER', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2024-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), QS = SG.quarterly, Q1 = QS[QS.length - 1];
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ix = fy => F.years.indexOf(fy);

// 1) Fleet build (MU × ₹/kWh) vs the model's segment
const PB = AS.powerBuild, bld = F.years.map((y, i) => ({ y, mw: PB.capacityMw[i], plf: PB.plf[i], mu: PB.salesMu[i], rpk: PB.revPerKwh[i], epk: PB.ebitdaPerKwh[i], rev: PB.salesMu[i] * PB.revPerKwh[i] / 10, eb: PB.salesMu[i] * PB.ebitdaPerKwh[i] / 10, mRev: F.seg.power.revenue[i], mE: F.seg.power.adjEbitda[i] }));
bld.forEach(r => { if (Math.abs(r.mRev / r.rev - 1) > 0.005 || Math.abs(r.mE / r.eb - 1) > 0.005) throw new Error(`ADANIPOWER build check failed ${r.y}: model rev ${n0(r.mRev)} vs ${n0(r.rev)}, EBITDA ${n0(r.mE)} vs ${n0(r.eb)}`); });

// 2) JPVL (24%, 164.48 cr shares) at the 30-Sep-2026 close; NCI at book
const JPVL = { sh: 164.4830118, cost: 2993.59, px: CL.JPPOWER };
JPVL.mv = JPVL.sh * JPVL.px;
const JPADJ = { base: Math.round(JPVL.mv * 0.8), bull: Math.round(JPVL.mv), bear: Math.round(JPVL.mv * 0.7) };
const NCI = 1465;

// 3) Own one-year-forward EV/EBITDA (weekly closes); continuing operating EBITDA by FY (company basis less continuing OI)
const contOp = Object.fromEntries(SA.filter(a => a.contOpEbitda).map(a => [2000 + +a.fy.slice(2), a.contOpEbitda]));
const contAll = Object.fromEntries(SA.map(a => [2000 + +a.fy.slice(2), a.contEbitda])); // incl. continuing OI (trough-test proxy before FY23)
const opBy = { ...contOp }, repBy = {};
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; repBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
SA.forEach(a => { repBy[2000 + +a.fy.slice(2)] = a.ebitdaScr; });
const PERP = { 2021: 13215, 2022: 13215, 2023: 13215, 2024: 7315, 2025: 3057, 2026: 0 }; // Mar-21 = Mar-22 (gap)
const bs = S.tables['balance-sheet'], cashS = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'], nciS = S.schedules['balance-sheet']['Other Liabilities']['Non controlling int'];
const bsBy = {};
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') { const y = +p.slice(-4); bsBy[y] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p], nci: nciS[p] || 0, perp: PERP[y] || 0, sh: bs.rows['Equity Capital'][i] / 2 }; } });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsAt = d => bsBy[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const best3 = fy => Math.max(...[1, 2, 3].map(k => opBy[fy - k] ?? contAll[fy - k] ?? -Infinity));
const troughEb = fy => !(opBy[fy] > 0) || opBy[fy] < 0.5 * best3(fy);
const priceW = S.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d <= ASOF);
const evOf = (d, p) => { const q = bsAt(d); return p * q.sh + q.debt + q.perp + q.nci - q.cash - q.inv; };
const rowsFrom = (from, eb = opBy) => priceW.filter(([d]) => d >= from).map(([d, p]) => { const fy = fyOf(d), ev = evOf(d, p); return { d, fy, p, ev, m: ev / eb[fy], t: troughEb(fy) }; });
const stats = rows => { const v = rows.filter(r => !r.t).map(r => r.m); return { med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), n: v.length, min: Math.min(...v), max: Math.max(...v) }; };
const evRows = rowsFrom(FROM), OWN = stats(evRows), evNow = evRows[evRows.length - 1];
if (evRows.some(r => r.t)) throw new Error('ADANIPOWER: trough year inside the window: re-check the rule');
const evRows21 = rowsFrom('2021-04-01'), OWN21 = stats(evRows21), OWN23 = stats(rowsFrom('2023-04-01')), OWNREP = stats(rowsFrom(FROM, repBy));
const evByFy = Object.fromEntries([...new Set(evRows21.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows21.filter(r => r.fy === fy).map(r => r.m)), eb: opBy[fy], n: evRows21.filter(r => r.fy === fy).length, trough: troughEb(fy) }]));
const q26 = bsBy[2026], netDebt26 = q26.debt - q26.cash - q26.inv;
const evCoreNow = mcap + netDebt26 + NCI;
const fwdEv27 = evCoreNow / F.ebitda[0], fwdEvNow = evCoreNow / F.ebitda[1], fwdEvSep = evCoreNow / sep(F.ebitda);

// 4) Sector move: the ten peers, current vs median over the same window (and the five-year and Apr-2023 windows)
const SET = D.peers.set;
const PEERS = peersAsOf(SET, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const medFrom = (sym, ch, k, from) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const moveOf = (metric, from) => Object.fromEntries(SET.map(s => { const cur = metric === 'ev' ? P[s]?.evEbitda : P[s]?.pe, md = metric === 'ev' ? medFrom(s, 'evEbitda', 'EV Multiple', from) : medFrom(s, 'pe', 'Price to Earning', from); return [s, cur && md ? { cur, md, mv: (cur / md - 1) * 100 } : null]; }));
const EVMV = moveOf('ev', FROM), PEMV = moveOf('pe', FROM), EVMV5 = moveOf('ev', '2021-09-30'), PEMV5 = moveOf('pe', '2021-09-30'), EVMV23 = moveOf('ev', '2023-04-01');
const mvMed = o => medOf(Object.values(o).filter(Boolean).map(x => x.mv));
const sectorMv = mvMed(EVMV), k = 1 + sectorMv / 100, SENSMV = { ev5: mvMed(EVMV5), pe5: mvMed(PEMV5), ev23: mvMed(EVMV23), pe: mvMed(PEMV) };
const shortName = s => ({ NTPC: 'NTPC', POWERGRID: 'Power Grid', TATAPOWER: 'Tata Power', JSWENERGY: 'JSW Energy', NHPC: 'NHPC', TORNTPOWER: 'Torrent Power', NLCINDIA: 'NLC India', SJVN: 'SJVN', CESC: 'CESC', NAVA: 'Nava' }[s] || s);

// 5) Multiples (nearest half-turn); P/E cross-check on EPS to owners before one-offs (continuing PBT ÷ reported PBT)
const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
const epsAdj = { 2024: 20829 * 11470 / 20792 / shares, 2025: 12939 * 13926 / 16360 / shares, 2026: 12834 * 13354 / 15500 / shares };
F.years.forEach((y, i) => { epsAdj[2000 + +y.slice(2, 4)] = F.eps[i]; });
const peRows = priceW.filter(([d]) => d >= FROM).map(([d, p]) => ({ d, fy: fyOf(d), m: p / epsAdj[fyOf(d)] }));
const PEOWN = stats(peRows), kPe = 1 + SENSMV.pe / 100;
const PEMULT = { base: half(PEOWN.med * kPe), bull: half(PEOWN.p75 * kPe), bear: half(PEOWN.p25 * kPe) };

// Valuation outputs, sensitivities, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), ndSep = -(SP.find(p => /net debt/i.test(p.name))?.value || 0);
const tpAt = x => (x * ebSep - ndSep + JPADJ.base - NCI) / shares;
const SENS = [
 ['Base: own median since Apr-2024 × same-window peer move', OWN.med, sectorMv],
 ['Own median since Apr-2021 × five-year peer move', OWN21.med, SENSMV.ev5],
 ['Own median since Apr-2023 × peer move since Apr-2023', OWN23.med, SENSMV.ev23],
 ['Own median since Apr-2024 on reported EBITDA × peer move', OWNREP.med, sectorMv],
 ['Own median since Apr-2024, no peer move', OWN.med, 0],
].map(([label, med, mvp]) => ({ label, med, mvp, mult: half(med * (1 + mvp / 100)), tp: tpAt(half(med * (1 + mvp / 100))) }));
const STREETX = [14, 16, 18].map(x => ({ x, tp: tpAt(x) }));
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp)), fwdPe = price / F.eps[1];
const pxOn = d => (S.charts.price.Price.find(([x]) => x >= d) || [])[1];
const EV_EVENTS = { hb0: pxOn('2023-01-20'), hbLow: Math.min(...S.charts.price.Price.filter(([d]) => d >= '2023-01-20' && d <= '2023-03-31').map(x => x[1])), doj0: pxOn('2024-11-14'), doj1: pxOn('2024-11-22'), doj2: pxOn('2024-11-29') };

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, n0, n1, n2, pc, pc1, half, medOf, pct, SA, yr, A26, QS, Q1, price, shares, mcap, sep, ix,
  PB, bld, JPVL, JPADJ, NCI, opBy, repBy, PERP, bsBy, evRows, OWN, evRows21, OWN21, OWN23, OWNREP, evByFy, evNow, netDebt26, evCoreNow, fwdEv27, fwdEvNow, fwdEvSep,
  SET, PEERS, P, EVMV, PEMV, EVMV5, PEMV5, sectorMv, k, SENSMV, shortName, MULT, epsAdj, peRows, PEOWN, kPe, PEMULT,
  BM, mv, SP, ebSep, ndSep, tpAt, SENS, STREETX, rating, buyBelow, sellAbove, ST, medTp, fwdPe, EV_EVENTS, CL };
