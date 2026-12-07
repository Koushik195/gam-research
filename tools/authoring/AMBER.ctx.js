// Amber Enterprises initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// Peer set: the electronics-manufacturing (EMS) set fixed at the top of DIXON.ctx.js, without Amber itself. Natural set for a
// report on AMBER: DIXON, PGEL, KAYNES, SYRMA. Usable five-year P/E history: PGEL only (DIXON's reported trailing EPS carries
// Aditya Infotech fair-value gains, so its trailing P/E is distorted; KAYNES and SYRMA listed in 2022). Thin-peer rule: widened
// to the appliances and electricals set of LGEINDIA.ctx.js, exactly as DIXON did; used = PGEL, HAVELLS, BLUESTARCO, WHIRLPOOL,
// POLYCAB (VOLTAS trough, CROMPTON Q4FY26 loss). Base sector move = median over that full set. Sub-sets are sensitivity rows.
// Own history: no trough years under the house test (forward EPS never below half the prior three-year peak); FY25-FY26 EPS
// carry one-off Shivaliks (Titagarh Firema) JV losses and a loan write-off, so the base median uses EPS before them (company
// adjusted PAT to owners), as forecasts carry none; the house forwardMedian on reported EPS is a sensitivity row.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AMBER', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AMBER.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'AMBER', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30';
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

// 1) Segment, Electronics and other-income builds (checked against the model)
const SEG = F.seg, segM = k => SEG[k].adjEbitda.map((e, i) => e / SEG[k].revenue[i] * 100);
const EB = ASJ.elBuild, elOrg = [], elPh = [];
let org = SA.find(r => r.fy === 'FY26').elRev;
F.years.forEach((y, i) => {
  const r = SEG.cd.revenue[i] + SEG.el.revenue[i] + SEG.rl.revenue[i], e = SEG.cd.adjEbitda[i] + SEG.el.adjEbitda[i] + SEG.rl.adjEbitda[i];
  if (Math.abs(r - F.sales[i]) > 1) throw new Error(`AMBER segment revenue ${y}`);
  if (Math.abs(e - AS.unallocated[i] - F.ebitda[i]) > 1) throw new Error(`AMBER EBITDA build ${y}`);
  org *= 1 + EB.organicGrowth[i] / 100; const ph = EB.phonesMn[i] * EB.revPerPhone / 10; // Rs cr
  elOrg.push(org); elPh.push(ph);
  if (Math.abs(org + ph - SEG.el.revenue[i]) / SEG.el.revenue[i] > 0.005) throw new Error(`AMBER Electronics build ${y}: ${org + ph} vs ${SEG.el.revenue[i]}`);
  const eb = org * EB.organicMargin[i] / 100 + ph * EB.phoneMargin[i] / 100;
  if (Math.abs(eb - SEG.el.adjEbitda[i]) / SEG.el.adjEbitda[i] > 0.01) throw new Error(`AMBER Electronics EBITDA build ${y}: ${eb} vs ${SEG.el.adjEbitda[i]}`);
  if (Math.abs(AS.otherIncome[i] - F.otherIncome[i]) > 0.6) throw new Error(`AMBER other income ${y}`);
});
const fy26Seg = SA.find(r => r.fy === 'FY26'); if (Math.abs(fy26Seg.rev - A.sales[b]) > 2) throw new Error('AMBER FY26 segment sum');

// 2) Own one-year-forward P/E since Apr-2021, house sampling (every 5th weekly close). Base = EPS BEFORE one-offs: FY25 and FY26
//    profit to owners plus the Shivaliks JV losses / loan write-off the company adjusts out (FY25 Rs25.6 cr, FY26 Rs111.7 cr; all
//    in wholly owned Sidwal, so 100% to owners). Forecasts carry no exceptionals. House forwardMedian on reported EPS = sensitivity.
const FM = forwardMedian('AMBER', M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {}, epsAdj = {};
const pl = S.tables['profit-loss']; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
Object.assign(epsAdj, epsRep);
epsAdj[2025] = FY26.ownersAdjFy25 / FY26.sharesFy25; epsAdj[2026] = FY26.ownersAdj / FY26.shares;
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF);
const sampled = weekly.filter((_, i) => i % 5 === 0); // same points as forwardSeries
const series = (pts, by) => pts.map(([d, p]) => [d, by[fyOf(d)] > 0 ? Math.round(p / by[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null);
const fwdAdj = series(sampled, epsAdj), fwdAdjW = series(weekly, epsAdj), fwdRep = series(sampled, epsRep);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwdAdj, FROM), OWNW = stat(fwdAdjW, FROM), OWNREP = stat(fwdRep, FROM);
const OWN12 = stat(fwdAdjW, '2025-10-01'), OWN24 = stat(fwdAdjW, '2024-10-01');
const byFY = fy => stat(fwdAdjW, `${fy - 1}-04-01`, `${fy}-03-31`);
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), trailAdj = price / epsAdj[2026];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;
const troughTest = [2023, 2024, 2025, 2026, 2027, 2028].map(fy => { const pk = Math.max(epsRep[fy - 1], epsRep[fy - 2], epsRep[fy - 3]); return { fy, eps: epsRep[fy], half: pk / 2, trough: !(epsRep[fy] > 0) || epsRep[fy] < pk / 2 }; });

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their own medians (five-year base; same-window for sensitivities)
const SET = D.peers.set, USED = D.peers.used, EXCL = Object.keys(D.peers.excluded);
const PEERS = peersAsOf(['AMBER', ...SET], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = sym => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.pe?.['Price to Earning'] || []);
const qmed = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const medFrom = (sym, from) => { const v = ser(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mv5 = from => Object.fromEntries(['AMBER', ...SET].map(s => { const m = medFrom(s, from); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; }));
const dr5 = mv5(FIVE), dr12 = mv5('2025-10-01'), dr24 = mv5('2024-10-01'), drL = mv5('2022-12-01');
const sector = qmed(USED.map(s => dr5[s]));
const subsets = {
  appl4: qmed(['HAVELLS', 'BLUESTARCO', 'WHIRLPOOL', 'POLYCAB'].map(s => dr5[s])), pgel: dr5.PGEL, emsTwo: qmed(['PGEL', 'DIXON'].map(s => dr5[s])),
  withDixon: qmed([...USED, 'DIXON'].map(s => dr5[s])), allTen: qmed(SET.map(s => dr5[s]).filter(x => x != null)),
  emsListing: qmed(['PGEL', 'DIXON', 'KAYNES', 'SYRMA'].map(s => drL[s])), used12: qmed(USED.map(s => dr12[s])), used24: qmed(USED.map(s => dr24[s])),
};
const k = 1 + sector / 100;
const shortName = s => ({ AMBER: 'Amber Enterprises', DIXON: 'Dixon Technologies', PGEL: 'PG Electroplast', KAYNES: 'Kaynes Technology', SYRMA: 'Syrma SGS', HAVELLS: 'Havells India', VOLTAS: 'Voltas', BLUESTARCO: 'Blue Star', CROMPTON: 'Crompton Greaves Consumer', WHIRLPOOL: 'Whirlpool of India', POLYCAB: 'Polycab India' }[s] || s);

// 4) Multiples (derived, nearest half-turn): base = own forward median (EPS before one-offs) x five-year sector move;
//    bull = no sector move; bear = own 25th percentile x the move. Sensitivities are shown, never blended.
const MULT = { base: half(OWN.med * k), bull: half(OWN.med), bear: half(OWN.p25 * k) };
const ALT = { reported: half(FM.median * k), last12: half(OWN12.med * (1 + subsets.used12 / 100)), last24: half(OWN24.med * (1 + subsets.used24 / 100)),
  appl4: half(OWN.med * (1 + subsets.appl4 / 100)), withDixon: half(OWN.med * (1 + subsets.withDixon / 100)), emsTwo: half(OWN.med * (1 + subsets.emsTwo / 100)), allTen: half(OWN.med * (1 + subsets.allTen / 100)) };
const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };

// EV/EBITDA cross-check: own one-year-forward EV/EBITDA (EV at each sampled close = price x shares + Screener net debt at the
// last reported year-end; ÷ next full year's Screener-basis EBITDA) since Apr-2021.
const ebBy = {}, ndBy = {}, shBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; });
F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fwdEv = sampled.filter(([d]) => d >= FROM).map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
const EVS = stat(fwdEv, FROM);
const evMULT = { base: half(EVS.med * k), bull: half(EVS.med), bear: half(EVS.p25 * k) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const epsCagr = (Math.pow(F.eps[2] / epsAdj[2026], 1 / 3) - 1) * 100;
const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp);
const medTp = medOf(latest.map(s => s.tp)), withEps = ST.filter(s => s.eps && s.eps.FY28E);

module.exports = { ROOT, RD, C, D, SG, ASJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, n0, n1, n2, pc, pc1, half, medOf, SA, SQ, QL, b, price, shares, mcap, sep, Q1, FY26,
  SEG, segM, EB, elOrg, elPh, FM, fyOf, epsRep, epsAdj, fwdAdj, fwdAdjW, fwdRep, OWN, OWNW, OWNREP, OWN12, OWN24, byFY, fwdNow, sepNow, trailAdj, trailEps, trailPe, troughTest,
  SET, USED, EXCL, PEERS, P, dr5, dr12, drL, sector, subsets, k, shortName, MULT, ALT, epsSep, fwdEv, EVS, evMULT, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, withEps };

if (require.main === module) {
  console.log('seg margins', ['cd', 'el', 'rl'].map(s => segM(s).map(n1).join('/')).join(' | '), 'elOrg', elOrg.map(n0), 'phones', elPh.map(n0), 'dep', F.dep.map(n0));
  console.log('OWN adj', OWN, 'weekly', OWNW.med, 'reported', OWNREP.med, 'house FM', FM.median, FM.troughYears, '12m', OWN12.med, '24m', OWN24.med);
  console.log('byFY', [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwdNow), n1(sepNow), 'trail adj', n1(trailAdj), 'trail rep', n1(trailPe));
  console.log('trough', troughTest.map(t => `FY${t.fy - 2000} ${n1(t.eps)} vs ${n1(t.half)} ${t.trough ? 'TROUGH' : 'ok'}`).join('; '));
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), '| sector', sector.toFixed(2), 'subsets', JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, +v.toFixed(1)]))));
  console.log('MULT', MULT, 'ALT', ALT, 'EV', EVS.med, EVS.p25, evMULT, 'epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'epsAdj', n1(epsAdj[2025]), n1(epsAdj[2026]));
}
