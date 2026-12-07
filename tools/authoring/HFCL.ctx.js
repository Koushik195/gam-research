// HFCL initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// ===================== TELECOM-EQUIPMENT / OPTICAL-FIBRE PEER SET (set here; TEJASNET matches it) =========================
// Natural set (BRIEF B49): TEJASNET, STLTECH, AKSHOPTFBR (Aksh Optifibre), ITI, VINDHYATEL, BIRLACABLE (screener.json fetched
// 4-Dec-2026). Usable five-year P/E history: VINDHYATEL only.
//   TEJASNET   - loss years inside the window (FY22, FY23, FY26; every quarter from Q3FY26).
//   STLTECH    - distorted: losses FY24-FY25, 2025 demerger of global services into STL Networks, ~148x trailing P/E on a
//                recovering base vs a 26x median (a +466% "move" that is arithmetic).
//   ITI, AKSHOPTFBR - loss-makers without a usable P/E history.   BIRLACABLE - trough-distorted (FY25 EPS Rs1.63 vs Rs10.98).
//   STLNETWORK (listed 2025), RRKABEL (Sep-2023): no five-year history.  HFCL itself excluded.
// Thin-peer rule (BRIEF): fewer than three usable names, so the set is WIDENED to the listed cable makers brokers group HFCL
// with (Arihant files it under "Cables"): POLYCAB, KEI, FINCABLES.
// Sector move (base) = median over the full widened set VINDHYATEL, POLYCAB, KEI, FINCABLES: trailing P/E at the 30-Sep-2026
// close vs five-year medians (from 30-Sep-2021). A TEJASNET report drops itself (it is excluded anyway) and uses the same four.
// Sub-sets (telecom-only, cables-only) and same-window moves are sensitivity rows only.
// =========================================================================================================================
// OWN MULTIPLE: house forwardMedian since Apr-2021 (every 5th weekly close). Trough test: FY25 EPS Rs1.23 is just above half of
// FY24's Rs2.29 (Rs1.15), so no trough years. Not a turnaround under the 24-Nov rule (EPS was positive throughout, Rs1.2-2.3),
// but earnings broke upward in FY26-27 (to Rs6-9) and the stock re-rated from Apr-2026: a regime break. 1-Dec decision:
// publish on the rule, show the post-break window (since 1-Apr-2026, same-window peer move) as a sensitivity and flag it.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HFCL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HFCL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'HFCL', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BREAK = '2026-04-01', L12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26;

// 1) Segment build checks (four segments less unallocated = model EBITDA) and other income (all non-treasury)
const SEG = F.seg, KEYS = ['tp', 'def', 'tk', 'oth'], segM = k => SEG[k].adjEbitda.map((e, i) => e / SEG[k].revenue[i] * 100);
F.years.forEach((y, i) => {
  const r = KEYS.reduce((s, k) => s + SEG[k].revenue[i], 0), e = KEYS.reduce((s, k) => s + SEG[k].adjEbitda[i], 0);
  if (Math.abs(r - F.sales[i]) > 1) throw new Error(`HFCL segment revenue ${y}`);
  if (Math.abs(e - AS.unallocated[i] - F.ebitda[i]) > 1) throw new Error(`HFCL EBITDA build ${y}`);
  if (Math.abs(F.otherIncome[i] - AS.otherIncome[i]) > 0.6) throw new Error(`HFCL other income ${y}`);
});
const fy26Seg = SA.find(r => r.fy === 'FY26'); if (Math.abs(fy26Seg.tpRev + fy26Seg.defRev + fy26Seg.tkRev + fy26Seg.othRev - A.sales[b]) > 2) throw new Error('HFCL FY26 segment sum');
const ttmOI = 65.25 - 14.53 + 31.15; // FY26 other income less Q1FY26 plus Q1FY27 (presentations)

// 2) Own one-year-forward P/E since Apr-2021: house forwardMedian (Screener EPS history, our FY27-29E EPS)
const FM = forwardMedian('HFCL', M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), sampled = weekly.filter((_, i) => i % 5 === 0);
const series = pts => pts.map(([d, p]) => [d, epsRep[fyOf(d)] > 0 ? Math.round(p / epsRep[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= FROM);
const fwd = series(sampled), fwdW = series(weekly);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM), OWNW = stat(fwdW, FROM);
if (Math.abs(OWN.med - FM.median) > 0.05) throw new Error(`HFCL own median ${OWN.med} vs house ${FM.median}`);
const OWNB = stat(fwdW, BREAK), OWN12 = stat(fwdW, L12), OWNPRE = stat(fwd, FROM, '2025-03-31');
const byFY = fy => stat(fwdW, `${fy - 1}-04-01`, `${fy}-03-31`);
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their own medians (five-year base; same-window for sensitivities)
const SET = D.peers.set, USED = D.peers.used, EXCL = Object.keys(D.peers.excluded);
const PEERS = peersAsOf(['HFCL', ...SET], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = sym => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.pe?.['Price to Earning'] || []);
const qmed = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const medFrom = (sym, from) => { const v = ser(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = from => Object.fromEntries(SET.map(s => { const m = medFrom(s, from); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drB = mvF(BREAK), dr12 = mvF(L12);
const med5 = Object.fromEntries(SET.map(s => [s, medFrom(s, FIVE)]));
const sector = qmed(USED.map(s => dr5[s]));
const subsets = {
  cables: qmed(['POLYCAB', 'KEI', 'FINCABLES'].map(s => dr5[s])), telecom: dr5.VINDHYATEL, usedBreak: qmed(USED.map(s => drB[s])), used12: qmed(USED.map(s => dr12[s])),
  exVindhya: qmed(['POLYCAB', 'KEI', 'FINCABLES'].map(s => dr5[s])), withTejas: qmed([...USED, 'TEJASNET'].map(s => dr5[s])),
};
const k = 1 + sector / 100;
const shortName = s => ({ HFCL: 'HFCL', TEJASNET: 'Tejas Networks', STLTECH: 'Sterlite Technologies', AKSHOPTFBR: 'Aksh Optifibre', ITI: 'ITI', VINDHYATEL: 'Vindhya Telelinks', BIRLACABLE: 'Birla Cable', POLYCAB: 'Polycab India', KEI: 'KEI Industries', FINCABLES: 'Finolex Cables' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, L12, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, QL, b, price, shares, mcap, sep, Q1, FY26,
  SEG, KEYS, segM, ttmOI, FM, fyOf, epsRep, weekly, sampled, fwd, fwdW, stat, OWN, OWNW, OWNB, OWN12, OWNPRE, byFY, fwd27, fwdNow, sepNow, trailEps, trailPe,
  SET, USED, EXCL, PEERS, P, dr5, drB, dr12, med5, sector, subsets, k, shortName };
Object.assign(module.exports, require('./HFCL.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('seg margins', KEYS.map(s => `${s} ${segM(s).map(n1).join('/')}`).join(' | '), 'OI', F.otherIncome.map(n0), 'dep', F.dep.map(n0), 'ttmOI', n1(ttmOI));
  console.log('OWN', OWN, 'weekly', OWNW.med, 'house', FM.median, FM.troughYears, 'break', OWNB, '12m', OWN12.med, 'pre', OWNPRE.med);
  console.log('byFY', [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), n2(trailEps));
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), '| sector', sector.toFixed(2), 'subsets', JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, v == null ? null : +v.toFixed(1)]))));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'EV', X.EVS.med, X.EVS.p25, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp, 'dcfAlt', X.DCFALT);
}
