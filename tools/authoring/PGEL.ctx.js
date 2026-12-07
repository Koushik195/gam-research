// PG Electroplast initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// PEER SET (BRIEF B43; matches DIXON.ctx.js and LGEINDIA.ctx.js):
//   Natural EMS set without PGEL itself: DIXON, AMBER, KAYNES, SYRMA. Usable five-year P/E history: none.
//     DIXON  - excluded as distorted: reported trailing EPS carries the Aditya Infotech fair-value gains (Rs665 cr FY26,
//              Rs519 cr Q1FY27), so its Screener trailing P/E (42.8x) vs its five-year median (115.8x) shows a -63% "move"
//              that is mostly accounting (our Dixon report: ~94x on adjusted EPS). Sensitivity row only.
//     AMBER  - trough-distorted (DIXON.ctx.js). KAYNES, SYRMA - listed 2022, no five-year median.
//   Thin-peer rule (BRIEF): fewer than three usable names, so the set is WIDENED to the appliances and electricals set fixed
//   in LGEINDIA.ctx.js: HAVELLS, BLUESTARCO, WHIRLPOOL, POLYCAB used (VOLTAS trough, CROMPTON Q4FY26 loss excluded there).
//   Sector move (base) = median of the four used peers' trailing P/E at the 30-Sep-2026 close vs their five-year medians.
//   Sensitivity rows: with DIXON as reported; all ten names; post-break and 12-month windows (same-window peer moves).
// OWN MULTIPLE: house forwardMedian since Apr-2021 (every 5th weekly close), no trough years (EPS rose every year but FY26,
//   and FY26 Rs6.89 > half of FY25 Rs10.17). Not a turnaround (24-Nov rule): EPS was positive and rising from FY21, not a
//   break from a loss. The 2024-25 re-rating (forward P/E ~16-25x to 50-130x) is a regime break: 1-Dec decision = publish on
//   the rule, show the post-break window (since 1-Apr-2024) as a sensitivity and flag it.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PGEL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PGEL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'PGEL', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BREAK = '2024-04-01', L12 = '2025-10-01';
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

// 1) Business-line build (single reported segment): lines must sum to model revenue; other income is all non-treasury
const BL = AS.businessLines, LK = Object.keys(BL.base);
const LINES = Object.fromEntries(LK.map(k => [k, []])); LINES.newLines = BL.newLines.slice();
F.years.forEach((y, i) => {
  let t = BL.newLines[i];
  LK.forEach(k => { const v = (i ? LINES[k][i - 1] : BL.base[k]) * (1 + BL.growth[k][i] / 100); LINES[k].push(v); t += v; });
  if (Math.abs(t - F.sales[i]) > 2) throw new Error(`PGEL business lines ${y}: ${t} vs ${F.sales[i]}`);
  if (Math.abs(F.otherIncome[i] - AS.otherIncome[i]) > 0.6) throw new Error(`PGEL other income ${y}`);
});
const fy26Sum = LK.reduce((s, k) => s + BL.base[k], 0); if (Math.abs(fy26Sum - A.sales[b]) > 1) throw new Error('PGEL FY26 line sum');
const ttmOI = 54.8 - 18.2 + 8.0; // FY26 other income less Q1FY26 (Rs18.2 cr) plus Q1FY27 (Rs8.0 cr), BOB Capital table

// 2) Own one-year-forward P/E since Apr-2021, house sampling (forwardSeries: every 5th weekly close), reported EPS
const FM = forwardMedian('PGEL', M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {};
const pl = S.tables['profit-loss']; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
// Sensitivity: FY26 EPS before the PSI-2019 catch-up (Rs91.25 cr recognised in FY26 = 3.25x the Rs28.08 cr annual ceiling;
// at least Rs63.2 cr relates to earlier years), taxed at FY26's 23.1%
const psiCatch = FY26.psi2019 - FY26.psiCeilingPa, epsAdj = { ...epsRep };
epsAdj[2026] = epsRep[2026] - psiCatch * (1 - 0.231) / (A.pat[b] / A.eps[b]);
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF);
const sampled = weekly.filter((_, i) => i % 5 === 0); // same points as forwardSeries
const series = (pts, by) => pts.map(([d, p]) => [d, by[fyOf(d)] > 0 ? Math.round(p / by[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null);
const fwd = series(sampled, epsRep).filter(x => x[0] >= FROM), fwdW = series(weekly, epsRep).filter(x => x[0] >= FROM), fwdAdj = series(sampled, epsAdj).filter(x => x[0] >= FROM);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM), OWNW = stat(fwdW, FROM), OWNADJ = stat(fwdAdj, FROM);
if (Math.abs(OWN.med - FM.median) > 0.05) throw new Error(`PGEL own median ${OWN.med} vs house ${FM.median}`);
const OWNB = stat(fwdW, BREAK), OWN12 = stat(fwdW, L12), OWNPRE = stat(fwd, FROM, '2024-03-31');
const byFY = fy => stat(fwdW, `${fy - 1}-04-01`, `${fy}-03-31`);
const fwdNow = price / F.eps[1], fwd27 = price / F.eps[0], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their own medians (five-year base; same-window for sensitivities)
const SET = D.peers.set, USED = D.peers.used, EXCL = Object.keys(D.peers.excluded);
const PEERS = peersAsOf(['PGEL', ...SET], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, key = 'pe') => { const c = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts || {}; return key === 'pe' ? c.pe?.['Price to Earning'] || [] : c.evEbitda?.['EV Multiple'] || []; };
const qmed = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const medFrom = (sym, from) => { const v = ser(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mv = from => Object.fromEntries(SET.map(s => { const m = medFrom(s, from); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; }));
const dr5 = mv(FIVE), drB = mv(BREAK), dr12 = mv(L12), drL = mv('2022-12-01');
const med5 = Object.fromEntries(SET.map(s => [s, medFrom(s, FIVE)]));
const sector = qmed(USED.map(s => dr5[s]));
const subsets = {
  withDixon: qmed([...USED, 'DIXON'].map(s => dr5[s])), allTen: qmed(SET.map(s => dr5[s]).filter(x => x != null)),
  emsListing: qmed(['DIXON', 'AMBER', 'KAYNES', 'SYRMA'].map(s => drL[s])), usedBreak: qmed(USED.map(s => drB[s])), used12: qmed(USED.map(s => dr12[s])),
  exWhirl: qmed(USED.filter(s => s !== 'WHIRLPOOL').map(s => dr5[s])),
};
const k = 1 + sector / 100;
const shortName = s => ({ PGEL: 'PG Electroplast', DIXON: 'Dixon Technologies', AMBER: 'Amber Enterprises', KAYNES: 'Kaynes Technology', SYRMA: 'Syrma SGS', HAVELLS: 'Havells India', VOLTAS: 'Voltas', BLUESTARCO: 'Blue Star', CROMPTON: 'Crompton Greaves Consumer', WHIRLPOOL: 'Whirlpool of India', POLYCAB: 'Polycab India' }[s] || s);

// 4) Multiples (derived, nearest half-turn): base = own forward median x five-year sector move; bull = no sector move;
//    bear = own 25th percentile x the move. Sensitivities are shown, never blended.
const MULT = { base: half(OWN.med * k), bull: half(OWN.med), bear: half(OWN.p25 * k) };
const ALT = {
  postBreak: half(OWNB.med * (1 + subsets.usedBreak / 100)), last12: half(OWN12.med * (1 + subsets.used12 / 100)), preBreak: half(OWNPRE.med * k),
  withDixon: half(OWN.med * (1 + subsets.withDixon / 100)), allTen: half(OWN.med * (1 + subsets.allTen / 100)), adjEps: half(OWNADJ.med * k), exWhirl: half(OWN.med * (1 + subsets.exWhirl / 100)),
};
const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
const tpAt = m => Math.round(m * epsSep.base / 5) * 5;

// EV/EBITDA cross-check: own one-year-forward EV/EBITDA (EV at each sampled close, using the last reported year-end net debt
// and shares, ÷ next fiscal year's operating EBITDA excl. other income) since Apr-2021.
const ebBy = {}, ndBy = {}, shBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; });
F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fwdEv = sampled.filter(([d]) => d >= FROM).map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
const EVS = stat(fwdEv, FROM);
const evMULT = { base: half(EVS.med * k), bull: half(EVS.med), bear: half(EVS.p25 * k) };

const BM = V.blend.methods, mvm = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp);
const medTp = medOf(latest.map(s => s.tp)), withEps = ST.filter(s => s.eps && s.eps.FY28E);
const incentShare = FY26.govtIncentives / A.ebitda[b] * 100, opExIncent = (A.ebitda[b] - FY26.govtIncentives) / A.sales[b] * 100;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, L12, n0, n1, n2, pc, pc1, half, medOf, SA, SQ, QL, b, price, shares, mcap, sep, Q1, FY26,
  BL, LK, LINES, ttmOI, FM, fyOf, epsRep, epsAdj, psiCatch, fwd, fwdW, fwdAdj, OWN, OWNW, OWNADJ, OWNB, OWN12, OWNPRE, byFY, fwdNow, fwd27, sepNow, trailEps, trailPe,
  SET, USED, EXCL, PEERS, P, dr5, drB, dr12, drL, med5, sector, subsets, k, shortName, MULT, ALT, epsSep, tpAt, fwdEv, EVS, evMULT, BM, mv: mvm, rating, buyBelow, sellAbove, epsCagr,
  ST, latest, medTp, withEps, incentShare, opExIncent };

if (require.main === module) {
  console.log('lines', LK.map(kk => `${kk} ${LINES[kk].map(n0).join('/')}`).join(' | '), 'new', BL.newLines.join('/'), 'OI', F.otherIncome.map(n0), 'dep', F.dep.map(n0), 'ttmOI', ttmOI);
  console.log('OWN', OWN, 'weekly', OWNW.med, 'adjEps', OWNADJ.med, 'house', FM.median, FM.troughYears, 'break', OWNB, '12m', OWN12.med, 'pre', OWNPRE.med, 'epsAdj26', n2(epsAdj[2026]));
  console.log('byFY', [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), n2(trailEps));
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), '| sector', sector.toFixed(2), 'subsets', JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, +v.toFixed(1)]))));
  console.log('MULT', MULT, 'ALT', ALT, 'EV', EVS, evMULT, 'epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'incent', n1(incentShare), n1(opExIncent));
}
