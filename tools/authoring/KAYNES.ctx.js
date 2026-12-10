// Kaynes Technology initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// PEER SET: the electronics-manufacturing (EMS) set as SYRMA.ctx.js (same batch, finalised first), DIXON, AMBER and PGEL
//   applied it, without Kaynes itself. Natural set: DIXON, AMBER, PGEL, SYRMA. DIXON excluded (Aditya Infotech one-off gains
//   distort its trailing P/E), AMBER trough-distorted, SYRMA listed Aug-2022 (no five-year median, so not a member of the
//   published set). Thin-peer rule: widened to the appliances and electricals set of LGEINDIA.ctx.js, exactly as SYRMA did.
//   Used = PGEL, HAVELLS, BLUESTARCO, WHIRLPOOL, POLYCAB (VOLTAS trough, CROMPTON Q4FY26 loss).
// RECENT LISTING: Kaynes listed on 22-Nov-2022, so the own window is since listing with the IPO month skipped (from
//   1-Dec-2022, as SYRMA, CLEAN, MANKIND) and, per PLAYBOOK §7c (A21), the sector move is the used peers' trailing P/E at the
//   30-Sep-2026 close vs their own medians over the SAME window. Own forward P/E on EVERY weekly close (forwardSeries keeps every
//   5th point; HYUNDAI.ctx.js) plus the as-of close; the house forwardMedian figure is shown alongside.
// REGIME BREAK (BRIEF, 1-Dec rule): the stock de-rated after the Dec-2025 disclosure questions and the May-2026 guidance miss.
//   We publish on the rule as written and show the post-break window (since 1-Dec-2025, peers' move over the same window) as a
//   sensitivity row, flagged in the report. Other sensitivities: last 12 months, five-year peer move, SYRMA included, DIXON
//   included, EMS names only, street multiples.
// Trough test (PLAYBOOK §4): forward EPS FY23 16.37, FY24 28.68, FY25 45.80, FY26 54.28, then ours (FY27E below FY26 but above
//   half of it); no trough years. Not a turnaround. Exceptional items small (FY26 −Rs2.6 cr pre-tax), so reported EPS is used.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'KAYNES', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'KAYNES.json'), 'utf8'));
const S = require('./KAYNES.patch').patchRaw(JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'KAYNES', 'screener.json'), 'utf8')));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2022-11-22', FROM = '2022-12-01', FIVE = '2021-09-30', L12 = '2025-10-01', BREAK = '2025-12-01';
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

// 1) Business-line build: lines + OSAT/PCB must sum to model revenue
const BL = AS.businessLines, LK = Object.keys(BL.base);
const LINES = Object.fromEntries(LK.map(k => [k, []])); LINES.osatPcb = BL.newLines.slice();
F.years.forEach((y, i) => {
  let t = BL.newLines[i];
  LK.forEach(k => { const v = (i ? LINES[k][i - 1] : BL.base[k]) * (1 + BL.growth[k][i] / 100); LINES[k].push(v); t += v; });
  if (Math.abs(t - F.sales[i]) > 3) throw new Error(`KAYNES lines ${y}: ${t} vs ${F.sales[i]}`);
  if (Math.abs(F.otherIncome[i] - AS.otherIncome[i]) > 0.6) throw new Error(`KAYNES other income ${y}`);
});
const fy26Sum = LK.reduce((s, k) => s + BL.base[k], 0); if (Math.abs(fy26Sum - A.sales[b]) > 1) throw new Error('KAYNES FY26 line sum');
const ttmOI = 157 - 27 + 14; // Screener other income: FY26 Rs157 cr less Q1FY26 Rs27 cr plus Q1FY27 Rs14 cr (as reported)

// 2) Own one-year-forward P/E since 1-Dec-2022 on every weekly close plus the as-of close (realised EPS, then ours)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {};
const pl = S.tables['profit-loss']; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = M.price.series.filter(([d]) => d <= ASOF);
if (weekly.at(-1)[0] < ASOF) weekly.push([ASOF, price]);
const series = (pts, by) => pts.map(([d, p]) => [d, by[fyOf(d)] > 0 ? Math.round(p / by[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null);
const fwdAll = series(weekly, epsRep), fwd = fwdAll.filter(x => x[0] >= FROM);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM), OWN12 = stat(fwd, L12), OWNLIST = stat(fwdAll, LISTED), OWNB = stat(fwd, BREAK);
const FM = forwardMedian('KAYNES', M, { from: FROM }), FM12 = forwardMedian('KAYNES', M, { from: L12 });
const byFY = fy => stat(fwdAll, `${fy - 1}-04-01`, `${fy}-03-31`);
const fwdNow = price / F.eps[1], fwd27 = price / F.eps[0], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;
const trough = fy => { const prev = [epsRep[fy - 1], epsRep[fy - 2], epsRep[fy - 3]].filter(v => v != null); return !(epsRep[fy] > 0) || epsRep[fy] < 0.5 * Math.max(...prev); };
const troughYears = [2024, 2025, 2026, 2027, 2028].filter(trough);

// 3) Sector move: used peers' trailing P/E at the 30-Sep close vs their own medians over the same window (base: since 1-Dec-2022)
const SET = D.peers.set, USED = D.peers.used, EXCL = Object.keys(D.peers.excluded);
const PEERS = peersAsOf(['KAYNES', ...SET], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.pe?.['Price to Earning'] || [];
const qmed = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const medFrom = (sym, from) => { const v = ser(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvFrom = from => Object.fromEntries(['KAYNES', ...SET].map(s => { const m = medFrom(s, from); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; }));
const drL = mvFrom(FROM), dr5 = mvFrom(FIVE), dr12 = mvFrom(L12), drB = mvFrom(BREAK);
const medL = Object.fromEntries(['KAYNES', ...SET].map(s => [s, medFrom(s, FROM)]));
const sector = qmed(USED.map(s => drL[s]));
const subsets = {
  five: qmed(USED.map(s => dr5[s])), last12: qmed(USED.map(s => dr12[s])), postBreak: qmed(USED.map(s => drB[s])),
  withSyrma: qmed([...USED, 'SYRMA'].map(s => drL[s])), withDixon: qmed([...USED, 'DIXON'].map(s => drL[s])),
  emsOnly: qmed(['PGEL', 'SYRMA'].map(s => drL[s])), allTen: qmed(SET.map(s => drL[s]).filter(x => x != null)),
};
const k = 1 + sector / 100;
const shortName = s => ({ KAYNES: 'Kaynes Technology', SYRMA: 'Syrma SGS', PGEL: 'PG Electroplast', DIXON: 'Dixon Technologies', AMBER: 'Amber Enterprises', HAVELLS: 'Havells India', VOLTAS: 'Voltas', BLUESTARCO: 'Blue Star', CROMPTON: 'Crompton Greaves Consumer', WHIRLPOOL: 'Whirlpool of India', POLYCAB: 'Polycab India' }[s] || s);

// 4) Multiples (derived, nearest half-turn): base = own median since 1-Dec-2022 x same-window move; bull = no move;
//    bear = own 25th percentile x the move. Sensitivities shown, never blended.
const MULT = { base: half(OWN.med * k), bull: half(OWN.med), bear: half(OWN.p25 * k) };
const ALT = {
  last12: half(OWN12.med * (1 + subsets.last12 / 100)), five: half(OWN.med * (1 + subsets.five / 100)), house: half(FM.median * k),
  postBreak: half(OWNB.med * (1 + subsets.postBreak / 100)),
  withSyrma: half(OWN.med * (1 + subsets.withSyrma / 100)), withDixon: half(OWN.med * (1 + subsets.withDixon / 100)), emsOnly: half(OWN.med * (1 + subsets.emsOnly / 100)),
};
const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
const tpAt = m => Math.round(m * epsSep.base / 5) * 5;

// EV/EBITDA cross-check: own one-year-forward EV/EBITDA on every weekly close since 1-Dec-2022 (EV = price x shares of the
// last reported year plus that year-end's net debt; ÷ next fiscal year's EBITDA, ours for FY27-29E).
const ebBy = {}, ndBy = {}, shBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; });
F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fwdEv = weekly.filter(([d]) => d >= FROM).map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
const EVS = stat(fwdEv, FROM);
const evMULT = { base: half(EVS.med * k), bull: half(EVS.med), bear: half(EVS.p25 * k) };

const BM = V.blend.methods, mvm = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp);
const medTp = medOf(latest.map(s => s.tp)), withEps = ST.filter(s => s.current && s.eps && s.eps.FY28E);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, FROM, FIVE, L12, BREAK, n0, n1, n2, pc, pc1, half, medOf, SA, SQ, QL, b, price, shares, mcap, sep, Q1, FY26,
  BL, LK, LINES, ttmOI, FM, FM12, fyOf, epsRep, fwd, fwdAll, OWN, OWN12, OWNLIST, OWNB, byFY, fwdNow, fwd27, sepNow, trailEps, trailPe, troughYears,
  SET, USED, EXCL, PEERS, P, drL, dr5, dr12, drB, medL, sector, subsets, k, shortName, MULT, ALT, epsSep, tpAt, fwdEv, EVS, evMULT, BM, mv: mvm, rating, buyBelow, sellAbove, epsCagr,
  ST, latest, medTp, withEps };

if (require.main === module) {
  console.log('lines', LK.map(kk => `${kk} ${LINES[kk].map(n0).join('/')}`).join(' | '), 'new', BL.newLines.join('/'), 'sales', F.sales.map(n0).join('/'), 'ttmOI', ttmOI);
  console.log('OWN', OWN, 'house', FM.median, FM.troughYears, '12m', OWN12, 'house12', FM12.median, 'listing', OWNLIST.med, 'break', OWNB, 'troughs', troughYears);
  console.log('byFY', [2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), n2(trailEps));
  console.log('drL', Object.entries(drL).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), '| sector', sector.toFixed(2), 'subsets', JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, +v.toFixed(1)]))));
  console.log('MULT', MULT, 'ALT', ALT, 'EV', EVS, evMULT, 'epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'tpAt', [MULT.base, ALT.last12, 40, 45].map(tpAt));
}
