// Welspun Corp initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// ===================== STEEL-PIPES PEER SET (set here; JINDALSAW, MAHSEAMLES, APLAPOLLO, RATNAMANI match it) =================
// Natural set (BRIEF B04): listed Indian pipe and tube makers with five-year Screener history (screener.json fetched 7-Dec-2026):
//   JINDALSAW (Jindal Saw), MAHSEAMLES (Maharashtra Seamless), RATNAMANI (Ratnamani Metals & Tubes), APLAPOLLO (APL Apollo
//   Tubes), MANINDS (Man Industries), SURYAROSNI (Surya Roshni), HITECH (Hi-Tech Pipes). All seven have positive weekly P/E
//   points over the whole five years.
// Excluded: WELCORP itself; JINDALSAW - trough-distorted: trailing EPS to Jun-2026 Rs10.2 (Q2FY26-Q1FY27) is below half its
//   FY24-25 peak (Rs26.2-27.2), so its 27x trailing P/E vs a 10.3x median (+163%) is earnings collapsing, not a re-rating.
// Used (six): MAHSEAMLES, RATNAMANI, APLAPOLLO, MANINDS, SURYAROSNI, HITECH (more than three, so no widening).
// Sector move (base) = median over the six of trailing P/E at the 30-Sep-2026 close vs five-year medians (from 30-Sep-2021;
//   tools/authoring/sector-factor.js method). A report on one of the six drops itself and uses the other five plus WELCORP
//   (WELCORP's own +78% re-rating is a genuine re-rating, not distortion). Sub-sets (large-diameter line pipe: MANINDS +
//   JINDALSAW; steel tubes: APLAPOLLO, HITECH, SURYAROSNI; seamless/stainless: MAHSEAMLES, RATNAMANI; all seven) are
//   sensitivity rows only. EV/EBITDA analogue for cross-checks.
// =========================================================================================================================
// OWN MULTIPLE: one-year-forward P/E since Apr-2021 on the house sampling (every 5th weekly close), on EPS BEFORE one-offs
// (A18 batch practice: Screener "Profit for PE", i.e. before the FY21/FY23/FY24/FY25 exceptional gains, incl. Rs843 cr in
// FY25; our FY27E less the Rs548 cr Q1FY27 EPIC gain). Trough rule: FY23 (EPS Rs5.9 vs FY21 Rs23.9) is left out. The house
// forwardMedian on reported EPS is a sensitivity row. Regime break: the stock tripled from ~Rs800 (Mar-2026) to Rs2,717 and
// its forward P/E went from ~10-12x to ~25x; 1-Dec decision: publish on the rule, show the post-break window (since
// 1-Apr-2026, same-window peer move) and flag it.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'WELCORP', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'WELCORP.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'WELCORP', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BREAK = '2026-04-01', L12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(v => v != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, GAIN = 548, ASSOC = AS.otherIncome.map((x, i) => (i === 0 ? x - GAIN : x));

// 1) Business-line build must sum to model revenue; tax line = 25.5% on PBT excl. associates and the EPIC gain + minorities
const RB = AS.revenueBuild.lines;
F.years.forEach((y, i) => { const s = RB.reduce((t, l) => t + l.values[i], 0); if (Math.abs(s / F.sales[i] - 1) > 0.005) throw new Error(`WELCORP build ${y}: lines ${s} vs model ${F.sales[i]}`); });
if (Math.abs(RB.reduce((t, l) => t + l.fy26, 0) - A.sales[b]) > 2) throw new Error('WELCORP FY26 build');
const taxCheck = F.years.map((y, i) => ({ y, rate: F.tax[i] / F.pbt[i] * 100, implied: (0.255 * (F.pbt[i] - ASSOC[i] - (i === 0 ? GAIN : 0)) + 8) / F.pbt[i] * 100 }));
const epsX = F.eps.map((e, i) => (i === 0 ? (F.pat[0] - GAIN) / shares : e)); // FY27E before the one-off gain

// 2) Own one-year-forward P/E since Apr-2021: EPS before one-offs (base) and reported EPS (house forwardMedian)
const pl = S.tables['profit-loss'], pfp = S.schedules['profit-loss']['Net Profit']['Profit for PE'], pfe = S.schedules['profit-loss']['Net Profit']['Profit for EPS'];
const epsR = {}, epsB = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { const y = +p.slice(-4), e = pl.rows['EPS in Rs'][i], sh = pfe[p] / e; epsR[y] = e; epsB[y] = sh > 0 ? pfp[p] / sh : e; } });
F.years.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsR[fy] = F.eps[i]; epsB[fy] = epsX[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const troughOf = by => fy => { const pk = Math.max(by[fy - 1], by[fy - 2], by[fy - 3]); return !(by[fy] > 0) || by[fy] < 0.5 * pk; };
const tB = troughOf(epsB), tR = troughOf(epsR);
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), sampled = weekly.filter((_, i) => i % 5 === 0);
const series = (pts, by, tr) => pts.filter(([d]) => d >= FROM).map(([d, p]) => [d, by[fyOf(d)] > 0 ? Math.round(p / by[fyOf(d)] * 10) / 10 : null, tr(fyOf(d))]).filter(x => x[1] != null);
const fwdAll = series(sampled, epsB, tB), fwd = fwdAll.filter(x => !x[2]).map(x => [x[0], x[1]]);
const fwdW = series(weekly, epsB, tB).filter(x => !x[2]).map(x => [x[0], x[1]]);
const fwdR = series(sampled, epsR, tR).filter(x => !x[2]).map(x => [x[0], x[1]]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM), OWNW = stat(fwdW, FROM), OWNR = stat(fwdR, FROM);
const FM = forwardMedian('WELCORP', M);
if (Math.abs(OWNR.med - FM.median) > 0.05) throw new Error(`WELCORP reported-EPS median ${OWNR.med} vs house ${FM.median}`);
const troughFy = [...new Set(fwdAll.filter(x => x[2]).map(x => `FY${String(fyOf(x[0])).slice(2)}`))];
const OWNB = stat(fwdW, BREAK), OWN12 = stat(fwdW, L12), OWNPRE = stat(fwd, FROM, '2026-03-31');
const byFY = fy => stat(fwdW, `${fy - 1}-04-01`, `${fy}-03-31`);
const fwd27 = price / epsX[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailEpsX = trailEps - GAIN / shares;

// 3) Sector move: peers' trailing P/E (and EV/EBITDA) at the 30-Sep close vs their own medians
const SET = D.peers.set, USED = D.peers.used, EXCL = Object.keys(D.peers.excluded);
const PEERS = peersAsOf(['WELCORP', ...SET], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || []);
const medFrom = (sym, from, ch = 'pe', k = 'Price to Earning') => qmed(ser(sym, ch, k).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const mvF = (from, ev) => Object.fromEntries(['WELCORP', ...SET].map(s => { const cur = ev ? P[s]?.evEbitda : P[s]?.pe, m = ev ? medFrom(s, from, 'evEbitda', 'EV Multiple') : medFrom(s, from); return [s, cur && m ? (cur / m - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drB = mvF(BREAK), dr12 = mvF(L12), ev5 = mvF(FIVE, true);
const med5 = Object.fromEntries(['WELCORP', ...SET].map(s => [s, medFrom(s, FIVE)]));
const sector = qmed(USED.map(s => dr5[s])), evSector = qmed(USED.map(s => ev5[s]));
const subsets = {
  linePipe: qmed(['MANINDS', 'JINDALSAW'].map(s => dr5[s])), tubes: qmed(['APLAPOLLO', 'HITECH', 'SURYAROSNI'].map(s => dr5[s])), seamless: qmed(['MAHSEAMLES', 'RATNAMANI'].map(s => dr5[s])),
  all7: qmed(SET.map(s => dr5[s])), usedBreak: qmed(USED.map(s => drB[s])), used12: qmed(USED.map(s => dr12[s])),
};
const k = 1 + sector / 100;
const shortName = s => ({ WELCORP: 'Welspun Corp', JINDALSAW: 'Jindal Saw', MAHSEAMLES: 'Maharashtra Seamless', RATNAMANI: 'Ratnamani Metals', APLAPOLLO: 'APL Apollo Tubes', MANINDS: 'Man Industries', SURYAROSNI: 'Surya Roshni', HITECH: 'Hi-Tech Pipes' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, L12, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, QL, b, price, shares, mcap, sep, Q1, FY26, GAIN, ASSOC,
  RB, taxCheck, epsX, epsR, epsB, fyOf, weekly, sampled, fwd, fwdW, fwdR, stat, OWN, OWNW, OWNR, FM, troughFy, OWNB, OWN12, OWNPRE, byFY, fwd27, fwdNow, sepNow, trailEps, trailEpsX,
  SET, USED, EXCL, PEERS, P, dr5, drB, dr12, ev5, med5, sector, evSector, subsets, k, shortName };
Object.assign(module.exports, require('./WELCORP.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('tax', taxCheck.map(t => `${t.y} ${n1(t.rate)} vs ${n1(t.implied)}`).join(' | '), 'epsX', epsX.map(n2), 'epsB', JSON.stringify(Object.fromEntries(Object.entries(epsB).filter(([y]) => y >= 2019).map(([y, v]) => [y, +n2(v)]))));
  console.log('OWN', OWN, 'weekly', OWNW.med, 'reported', OWNR.med, 'house', FM.median, FM.troughYears, 'trough', troughFy, 'break', OWNB, '12m', OWN12.med, 'pre', OWNPRE.med);
  console.log('byFY', [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(price / trailEps), n1(price / trailEpsX));
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), '| sector', sector.toFixed(2), 'ev', evSector.toFixed(2), 'subsets', JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, v == null ? null : +v.toFixed(1)]))));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'EV', X.EVS.med, X.EVS.p25, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp, 'SOTP', X.SOTP);
}
