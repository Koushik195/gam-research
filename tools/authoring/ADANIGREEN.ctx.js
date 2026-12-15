// Adani Green Energy initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== METHOD (Power peer set settled 14-Dec, PLAYBOOK §7c; templates ADANIPOWER, NTPC) ===========================
// Primary method: EV/EBITDA, the way the street values AGEL (Jefferies 20x and JM 18x Sep-28E EBITDA; Emkay EV/EBITDA;
//   Bernstein DCF; Macquarie n.d.): Screener operating EBITDA (before other income; exceptional items, FX and derivative
//   items all sit below it) on Sep-28E (½ FY28E + ½ FY29E) × one derived multiple, less net debt at Sep-27E, minorities
//   (book) and the promoter-held perpetual securities.
// Multiple: own ONE-YEAR-FORWARD EV/EBITDA on every weekly close FROM 1-APR-2021. EV = price × shares + borrowings +
//   perpetual securities + minorities (book) + promoter warrants (Jan-2024 to Mar-2025: treasury method, 6.314 cr ×
//   max(0, price − ₹1,110.56 still payable); exercised in FY26: shares issued less the ₹7,012 cr received, until the
//   Mar-26 balance sheet carries them) − cash − investments, at the latest published balance sheet
//   (FY results public by ~30-May); EBITDA = next full year (actual; our FY27E/FY28E for recent dates). Trough rule
//   (forward EBITDA below half the best of the prior three years) checked: none. Turnaround rule: does not apply (EBITDA
//   grew every year, ₹2,241 cr FY21 → ₹10,785 cr FY26; no near-zero-to-high break). The Jan-2023 short-seller report is
//   a valuation regime break (multiples 40-60x before, 15-30x after): per the 1-Dec-2026 decision the base stays on the
//   rule as written; post-break windows are sensitivity rows and the report flags it.
// Sector move: the ten-name Power set's EV/EBITDA now vs its five-year median (−0.75%, = sector-factor.js). Base = own
//   median × (1 + move); bull/bear = own 75th/25th percentile × (1 + move); nearest half-turn.
// P/E: own history is not meaningful (forward P/E 60-400x; the set excludes AGEL as distorted, P/E up to 1,074x), so
//   the relative cross-check is P/E at the ten power peers' median P/E at the 30-Sep close (bull/bear: 75th/25th
//   percentile); the own forward P/E (EPS before exceptional, FX and derivative items) is a sensitivity row only.
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ADANIGREEN', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ADANIGREEN.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'ADANIGREEN', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const pc2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`; // sector factors (medians of 0.1-rounded moves)
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), QS = SG.quarterly, Q1 = QS[QS.length - 1];
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ix = fy => F.years.indexOf(fy);

// 1) Capacity build vs the model's segment
const PB = AS.powerBuild, bld = F.years.map((y, i) => ({ y, add: PB.addMw[i], end: PB.endMw[i], avg: PB.avgMw[i], mpm: PB.muPerMw[i], mu: PB.avgMw[i] * PB.muPerMw[i], rpk: PB.revPerKwh[i],
  pRev: PB.avgMw[i] * PB.muPerMw[i] * PB.revPerKwh[i] / 10, bessE: PB.bessEbitda[i], bessR: PB.bessRevenue[i], gwh: PB.bessGwhAvg[i], mRev: F.seg.re.revenue[i], mE: F.seg.re.adjEbitda[i] }));
bld.forEach(r => { r.pE = r.pRev * PB.powerMarginPct / 100; r.rev = r.pRev + r.bessR + PB.otherOpRevenue[r.y === 'FY27E' ? 0 : r.y === 'FY28E' ? 1 : 2]; r.eb = r.pE + r.bessE + PB.bridge[0]; r.epk = r.pE / r.mu * 10;
  if (Math.abs(r.mRev / r.rev - 1) > 0.005 || Math.abs(r.mE / r.eb - 1) > 0.005) throw new Error(`ADANIGREEN build check failed ${r.y}: model rev ${n0(r.mRev)} vs ${n0(r.rev)}, EBITDA ${n0(r.mE)} vs ${n0(r.eb)}`); });

// 2) Claims ahead of equity at Mar-26: minorities (book) and perpetual securities
const NCI = 9914, PERP26 = 675;
const TJV = { mw: 2353 + 1050 + 1150, share: (2353 + 1050 + 1150) * 0.5 / C.business.capacityMw['Jun-26'].total };

// 3) Own one-year-forward EV/EBITDA (weekly closes)
const ebBy = {};
A.labels.forEach((l, i) => { if (/^FY\d\d$/.test(l)) ebBy[2000 + +l.slice(2)] = A.ebitda[i]; });
F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const PERP = { 2021: 1424, 2022: 1424, 2023: 1424, 2024: 1424, 2025: 1424, 2026: 675 }; // Mar-21 = Mar-22 (gap)
const WAR = { from: '2024-01-15', conv: '2025-04-01', n: 6.3143677, due: 1480.75 * 0.75 };
const bs = S.tables['balance-sheet'], cashS = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'], nciS = S.schedules['balance-sheet']['Other Liabilities']['Non controlling int'];
const bsBy = {};
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p) && p <= 'Mar 2026') { const y = +p.slice(-4); bsBy[y] = { y, debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p] || 0, nci: nciS[p] || 0, perp: PERP[y] || 0, sh: bs.rows['Equity Capital'][i] / 10 }; } });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsAt = d => bsBy[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const best3 = fy => Math.max(...[1, 2, 3].map(k => ebBy[fy - k] ?? -Infinity));
const troughEb = fy => !(ebBy[fy] > 0) || ebBy[fy] < 0.5 * best3(fy);
const priceW = S.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF);
// warrants: option value (treasury method) while outstanding; from FY26 (exercised, ₹7,012 cr received) shares issued less cash received
const warOf = (d, p, q) => (d < WAR.from || q.y >= 2026 ? 0 : d >= WAR.conv ? WAR.n * (p - WAR.due) : WAR.n * Math.max(0, p - WAR.due));
const evOf = (d, p) => { const q = bsAt(d); return p * q.sh + q.debt + q.perp + q.nci + warOf(d, p, q) - q.cash - q.inv; };
const rowsFrom = from => priceW.filter(([d]) => d >= from).map(([d, p]) => { const fy = fyOf(d), ev = evOf(d, p); return { d, fy, p, ev, m: ev / ebBy[fy], t: troughEb(fy) }; });
const stats = rows => { const v = rows.filter(r => !r.t).map(r => r.m); return { med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), n: v.length, min: Math.min(...v), max: Math.max(...v) }; };
const evRows = rowsFrom(FROM), OWN = stats(evRows), evNow = evRows[evRows.length - 1];
if (evRows.some(r => r.t)) throw new Error('ADANIGREEN: trough year inside the window: re-check the rule');
const W = { hb: '2023-02-01', a24: '2024-04-01', ltm: '2025-10-01', ren: '2025-01-01' };
const OWNW = Object.fromEntries(Object.entries(W).map(([k, f]) => [k, stats(rowsFrom(f))]));
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: ebBy[fy], n: evRows.filter(r => r.fy === fy).length }]));
const q26 = bsBy[2026], netDebt26 = q26.debt - q26.cash - q26.inv;
const evCoreNow = mcap + netDebt26 + NCI + PERP26;
const fwdEv27 = evCoreNow / F.ebitda[0], fwdEvNow = evCoreNow / F.ebitda[1], fwdEvSep = evCoreNow / sep(F.ebitda);

// 4) Sector move: the ten peers, current vs five-year median (and the sensitivity windows); renewables pair
const SET = D.peers.set, REN = D.peers.renewables;
const PEERS = peersAsOf(SET, ASOF), P = Object.fromEntries([...PEERS, ...peersAsOf(REN, ASOF)].map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const medFrom = (sym, ch, k, from) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const moveOf = (metric, from, set = SET) => Object.fromEntries(set.map(s => { const cur = metric === 'ev' ? P[s]?.evEbitda : P[s]?.pe, md = metric === 'ev' ? medFrom(s, 'evEbitda', 'EV Multiple', from) : medFrom(s, 'pe', 'Price to Earning', from); return [s, cur && md ? { cur, md: +md.toFixed(1), mv: +((cur / +md.toFixed(1) - 1) * 100).toFixed(1) } : null]; })); // rounded as sector-factor.js
const mvMed = o => medOf(Object.values(o).filter(Boolean).map(x => x.mv));
const EVMV = moveOf('ev', '2021-09-30'), PEMV = moveOf('pe', '2021-09-30');
const EVMVW = { hb: moveOf('ev', W.hb), a24: moveOf('ev', W.a24), ltm: moveOf('ev', W.ltm), ren: moveOf('ev', W.ren, REN) };
const sectorMv = mvMed(EVMV), k = 1 + sectorMv / 100;
const SENSMV = { pe5: mvMed(PEMV), ...Object.fromEntries(Object.entries(EVMVW).map(([kk, o]) => [kk, mvMed(o)])) };
if (Math.abs(sectorMv + 0.75) > 0.01 || Math.abs(SENSMV.pe5 + 5.9) > 0.01) throw new Error(`ADANIGREEN: factors ${sectorMv} / ${SENSMV.pe5} differ from sector-factor.js (−0.75% / −5.90%)`);
const shortName = s => ({ NTPC: 'NTPC', POWERGRID: 'Power Grid', TATAPOWER: 'Tata Power', JSWENERGY: 'JSW Energy', NHPC: 'NHPC', TORNTPOWER: 'Torrent Power', NLCINDIA: 'NLC India', SJVN: 'SJVN', CESC: 'CESC', NAVA: 'Nava', NTPCGREEN: 'NTPC Green', ACMESOLAR: 'ACME Solar' }[s] || s);

// 5) Multiples (nearest half-turn); P/E cross-check at the peers' median P/E; own P/E history as a sensitivity
const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
const peV = SET.map(s => P[s]?.pe).filter(x => x > 0);
const PEMULT = { base: half(medOf(peV)), bull: half(pct(peV, 0.75)), bear: half(pct(peV, 0.25)) };
const epsAdj = { 2023: (974 + 159 + 131 * 0.75) / 158.4, 2024: (1100 + 187 + 681 * 0.75) / 158.4, 2025: (1444 + 305 + 508 * 0.75) / 158.4, 2026: (1652 + 215 + 402 * 0.75) / 164.7 };
F.years.forEach((y, i) => { epsAdj[2000 + +y.slice(2, 4)] = F.eps[i]; });
const peRows = priceW.map(([d, p]) => ({ d, fy: fyOf(d), m: p / epsAdj[fyOf(d)] }));
const PEOWN = stats(peRows), PEOWNMULT = half(PEOWN.med * (1 + SENSMV.pe5 / 100));

// Valuation outputs, sensitivities, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), ndSep = -(SP.find(p => /net debt/i.test(p.name))?.value || 0);
const tpAt = (x, eb = ebSep) => (x * eb - ndSep - NCI - PERP26) / shares;
const SENS = [
 ['Base: own median since Apr-2021 × five-year peer move', OWN.med, sectorMv],
 ['Post-break: own median since Feb-2023 (after the short-seller report) × same-window peer move', OWNW.hb.med, SENSMV.hb],
 ['Own median since Apr-2024 × same-window peer move', OWNW.a24.med, SENSMV.a24],
 ['Last 12 months: own median since Oct-2025 × same-window peer move', OWNW.ltm.med, SENSMV.ltm],
 ['Renewables pair: own median since Jan-2025 × NTPC Green / ACME Solar move', OWNW.ren.med, SENSMV.ren],
 ['Own median since Apr-2021, no peer move', OWN.med, 0],
].map(([label, med, mvp]) => ({ label, med, mvp, mult: half(med * (1 + mvp / 100)), tp: tpAt(half(med * (1 + mvp / 100))) }));
const STREETX = [18, 20].map(x => ({ x, tp: tpAt(x) }));
const nciAlt = x => { const eq = x * ebSep - ndSep - PERP26; return { claim: eq * TJV.share, tp: eq * (1 - TJV.share) / shares }; };
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp)), fwdPe = price / F.eps[1];
const pxOn = d => (S.charts.price.Price.find(([x]) => x >= d) || [])[1];

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, n0, n1, n2, pc, pc1, pc2, half, medOf, pct, SA, yr, A26, QS, Q1, price, shares, mcap, sep, ix,
  PB, bld, NCI, PERP26, TJV, ebBy, PERP, WAR, bsBy, evRows, OWN, W, OWNW, evByFy, evNow, netDebt26, evCoreNow, fwdEv27, fwdEvNow, fwdEvSep,
  SET, REN, PEERS, P, EVMV, PEMV, EVMVW, sectorMv, k, SENSMV, shortName, MULT, PEMULT, peV, epsAdj, peRows, PEOWN, PEOWNMULT,
  BM, mv, SP, ebSep, ndSep, tpAt, SENS, STREETX, nciAlt, rating, buyBelow, sellAbove, ST, medTp, fwdPe, pxOn };
