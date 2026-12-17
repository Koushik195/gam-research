// Maharashtra Seamless initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// ===================== PEER SET: the steel-pipes set written at the top of WELCORP.ctx.js =====================
// Set: WELCORP, JINDALSAW, RATNAMANI, APLAPOLLO, MANINDS, SURYAROSNI, HITECH (+ MAHSEAMLES itself). This report drops itself
// and JINDALSAW (trough-distorted, exactly as the WELCORP set does: trailing EPS Rs10.2 vs a Rs26-27 FY24-25 peak) and uses
// the other five plus Welspun Corp, as the WELCORP header prescribes. Six usable names: no widening.
// Sector move (base) = median of the six's 30-Sep-2026 multiple vs its five-year median (from 30-Sep-2021), on EV/EBITDA for
// the primary method and on P/E for the P/E cross-check (tools/authoring/sector-factor.js method). Sub-sets (all seven incl.
// Jindal Saw; line pipe: WELCORP + MANINDS; tubes: APLAPOLLO, HITECH, SURYAROSNI; without Welspun) are sensitivity rows only.
// ===============================================================================================================
// PRIMARY METHOD: EV/EBITDA on Sep-28E operating EBITDA plus the net treasury at book (an SOTP of operations + treasury).
// No broker note dated up to 30-Sep-2026 with a disclosed method was found (deep.json street._note), so the method is our
// choice: (a) the last disclosed method was SOTP (ICICI Securities, 2016); (b) the closest covered peer, Jindal Saw, is valued
// on EV/EBITDA by its brokers; (c) net treasury is ~39% of market value and its income is mark-to-market, so a P/E capitalises
// fund gains. P/E (the pipes-set method WELCORP uses) and DCF are cross-checks.
// OWN MULTIPLE: one-year-forward EV/EBITDA since Apr-2021 on the house sampling (every 5th weekly close): EV = price x shares
// + Screener borrowings - cash - investments at the last published year-end; / next fiscal year's Screener operating EBITDA
// (our FY27-29E for recent dates). Trough rule applied to EBITDA (no year qualifies). The stock re-rated in 2023 (forward
// EV/EBITDA ~2-4x in FY22-23, 6-10x since): 1-Dec decision, publish on the rule, show the window since 1-Apr-2023 with the
// peers' same-window move as a flagged sensitivity. FY20-21 EPS was low but positive, so the turnaround rule does not apply.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MAHSEAMLES', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MAHSEAMLES.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'MAHSEAMLES', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BREAK = '2023-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const qmed = a => { const s = [...a].filter(v => v != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, TR = C.treasury;

// 1) Business-line build must sum to model revenue
const RB = AS.revenueBuild.lines;
F.years.forEach((y, i) => { const s = RB.reduce((t, l) => t + l.values[i], 0); if (Math.abs(s / F.sales[i] - 1) > 0.005) throw new Error(`MAHSEAMLES build ${y}: lines ${s} vs model ${F.sales[i]}`); });
if (Math.abs(RB.reduce((t, l) => t + l.fy26, 0) - A.sales[b]) > 2) throw new Error('MAHSEAMLES FY26 build');
// Other income split (engine: yield x opening net treasury + non-treasury items)
const trOpen = [(A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0), F.treasury[0], F.treasury[1]];
const oiTreasury = F.years.map((y, i) => AS.treasuryYield[i] / 100 * trOpen[i]), oiOther = AS.otherIncome;
F.years.forEach((y, i) => { if (Math.abs(oiTreasury[i] + oiOther[i] - F.otherIncome[i]) > 1) throw new Error(`MAHSEAMLES other income ${y}`); });
const oiTtm = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0);

// 2) Own one-year-forward EV/EBITDA since Apr-2021 (primary) and P/E (house forwardMedian; cross-check)
const ebBy = {}, ndBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const lastYe = d => (d.slice(5) >= '05-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
const troughEb = fy => !(ebBy[fy] > 0) || ebBy[fy] < 0.5 * Math.max(ebBy[fy - 1], ebBy[fy - 2], ebBy[fy - 3]);
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF);
if (weekly.at(-1)[0] < ASOF) weekly.push([ASOF, price]);
const sampled = weekly.filter((_, i) => i % 5 === 0);
const evPt = ([d, p]) => [d, Math.round((p * shares + ndBy[lastYe(d)]) / ebBy[fyOf(d)] * 10) / 10, troughEb(fyOf(d))];
const evAll = sampled.filter(([d]) => d >= FROM).map(evPt), fwdEv = evAll.filter(x => !x[2]).map(x => [x[0], x[1]]);
const fwdEvW = weekly.filter(([d]) => d >= FROM).map(evPt).filter(x => !x[2]).map(x => [x[0], x[1]]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const EVS = stat(fwdEv, FROM), EVW = stat(fwdEvW, FROM), EVB = stat(fwdEvW, BREAK), EVPRE = stat(fwdEvW, FROM, '2023-03-31');
const evTrough = [...new Set(evAll.filter(x => x[2]).map(x => `FY${String(fyOf(x[0])).slice(2)}`))];
const byFYev = fy => stat(fwdEvW, `${fy - 1}-04-01`, `${fy}-03-31`);
const FM = forwardMedian('MAHSEAMLES', M); // P/E on reported EPS; no trough year
const peSer = FM.series, PES = stat(peSer, FROM), PEB = stat(peSer, BREAK);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0);
const ndMar26 = ndBy[2026];

// 3) Sector move: the peers' EV/EBITDA and P/E at the 30-Sep close vs their own medians
const SET = D.peers.set, USED = D.peers.used;
const PEERS = peersAsOf(['MAHSEAMLES', ...SET], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || []);
const medFrom = (sym, from, ev) => qmed(ser(sym, ev ? 'evEbitda' : 'pe', ev ? 'EV Multiple' : 'Price to Earning').filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const mvF = (from, ev) => Object.fromEntries(['MAHSEAMLES', ...SET].map(s => { const cur = ev ? P[s]?.evEbitda : P[s]?.pe, m = medFrom(s, from, ev); return [s, cur && m ? (cur / m - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), ev5 = mvF(FIVE, true), evB = mvF(BREAK, true), drB = mvF(BREAK);
const med5 = Object.fromEntries(['MAHSEAMLES', ...SET].map(s => [s, medFrom(s, FIVE)])), evMed5 = Object.fromEntries(['MAHSEAMLES', ...SET].map(s => [s, medFrom(s, FIVE, true)]));
const evSector = qmed(USED.map(s => ev5[s])), peSector = qmed(USED.map(s => dr5[s]));
const subsets = {
  all7: qmed(SET.map(s => ev5[s])), linePipe: qmed(['WELCORP', 'MANINDS'].map(s => ev5[s])), tubes: qmed(['APLAPOLLO', 'HITECH', 'SURYAROSNI'].map(s => ev5[s])),
  exWel: qmed(USED.filter(s => s !== 'WELCORP').map(s => ev5[s])), ratnamani: ev5.RATNAMANI, evBreak: qmed(USED.map(s => evB[s])), peBreak: qmed(USED.map(s => drB[s])),
};
const kEv = 1 + evSector / 100, kPe = 1 + peSector / 100;
const shortName = s => ({ JINDALSAW: 'Jindal Saw', WELCORP: 'Welspun Corp', MAHSEAMLES: 'Maharashtra Seamless', RATNAMANI: 'Ratnamani Metals', APLAPOLLO: 'APL Apollo Tubes', MANINDS: 'Man Industries', SURYAROSNI: 'Surya Roshni', HITECH: 'Hi-Tech Pipes' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, n0, n1, n2, pc, pc1, half, qmed, SA, SQ, QL, b, price, shares, mcap, sep, Q1, FY26, TR,
  RB, trOpen, oiTreasury, oiOther, oiTtm, ebBy, ndBy, fyOf, weekly, sampled, fwdEv, fwdEvW, stat, EVS, EVW, EVB, EVPRE, evTrough, byFYev, FM, peSer, PES, PEB, trailEps, trailEbitda, ndMar26,
  SET, USED, PEERS, P, dr5, ev5, evB, drB, med5, evMed5, evSector, peSector, subsets, kEv, kPe, shortName };
Object.assign(module.exports, require('./MAHSEAMLES.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OI', oiTreasury.map(n0), oiOther, 'ttm', oiTtm, 'trOpen', trOpen.map(n0));
  console.log('EV own', EVS, 'weekly', EVW.med, 'break', EVB, 'pre', EVPRE.med, 'trough', evTrough, 'byFY', [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${byFYev(y).med}`).join(' '));
  console.log('PE house', FM.median, FM.troughYears, PES.p25, 'break', PEB.med, 'trailEps', n2(trailEps), 'trailEbitda', trailEbitda, 'ndMar26', ndMar26);
  console.log('ev5', Object.entries(ev5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), '| evSector', evSector.toFixed(2), 'peSector', peSector.toFixed(2), JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, v == null ? null : +v.toFixed(1)]))));
  console.log('EVMULT', X.evMULT, 'PEMULT', X.peMULT, 'ebSep', n0(X.ebSep.base), 'trSep', n0(X.trSep), 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'ALT', JSON.stringify(X.ALT), 'ALTTP', JSON.stringify(X.ALTTP));
  console.log('atPrice ev', n1(X.evAtPrice), 'pe', n1(X.peAtPrice), 'exCashPe', n1(X.exCashPe), 'scen', SC.bull.tp, SC.bear.tp);
}
