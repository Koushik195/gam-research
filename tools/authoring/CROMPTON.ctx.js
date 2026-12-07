// Crompton Greaves Consumer Electricals initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// Appliances and electricals peer set: MATCHES tools/authoring/LGEINDIA.ctx.js (set there first):
//     HAVELLS, VOLTAS, BLUESTARCO, CROMPTON, WHIRLPOOL, POLYCAB
// For a report ON Crompton the company itself is excluded, and VOLTAS stays excluded as a trough (FY26 EPS below half of FY25),
// so the sector move is the median of HAVELLS, BLUESTARCO, WHIRLPOOL and POLYCAB (trailing P/E at the 30-Sep-2026 close vs each
// one's five-year median) - the same four names and the same -24.3% as in the LG report. LGEINDIA (listed Oct-2025) is a
// sensitivity row only. Sensitivity rows: all five other names (Voltas in); LG added.
//
// Why other reports excluded Crompton: a Rs531 cr consolidated loss in Q4FY26 (FY26 EPS -Rs3.76). The cause is the Rs716.04 cr
// impairment of Butterfly goodwill (Rs506.05 cr) and trademarks / intangibles (Rs209.99 cr), plus Rs40.4 cr of restructuring and
// labour-code charges (AR FY26 note 28). House practice (HAVELLS, DIXON, VOLTAS, A18): the base median uses EPS before exceptional
// items (FY26 Rs7.70, from the AR tax reconciliation; FY22 Rs9.34 before the Butterfly acquisition cost); the reported-EPS house
// median is a sensitivity row. Trough rule on own history (forward EPS a loss or below half the best of the previous three
// years): on EPS before exceptional items no year is a trough (FY26 Rs7.70 vs half of FY25's Rs8.64); on reported EPS FY26 is,
// and the house function drops those points (forward-year FY26 = Apr-2024 to Mar-2025).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CROMPTON', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CROMPTON.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CROMPTON', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM5 = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2;
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2;
const Q1 = C.q1fy27, FY26 = C.fy26, OI = C.otherIncomeFy26;

// 1) Segment build checks: segments sum to model revenue; EBITDA = segment EBIT + segment D&A - corporate cost before D&A
const SEG = F.seg, KEYS = AS.segments.map(s => s.key);
const segM = k => SEG[k].adjEbitda.map((e, i) => e / SEG[k].revenue[i] * 100);
const segEbit = F.years.map((_, i) => KEYS.reduce((s, k) => s + SEG[k].adjEbitda[i], 0));
F.years.forEach((y, i) => {
  const rev = KEYS.reduce((s, k) => s + SEG[k].revenue[i], 0);
  if (Math.abs(rev - F.sales[i]) > 1) throw new Error(`CROMPTON segment revenue ${y}: ${rev} vs ${F.sales[i]}`);
  if (Math.abs(segEbit[i] + AS.segDepShare * F.dep[i] - AS.corpCash[i] - F.ebitda[i]) > 2) throw new Error(`CROMPTON EBITDA build ${y}: run node tools/authoring/CROMPTON.val.js`);
});
const treas0 = (A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0);
F.years.forEach((y, i) => { const built = AS.treasuryYield[i] / 100 * Math.max(i ? F.treasury[i - 1] : treas0, 0) + AS.otherIncome[i]; if (Math.abs(built - F.otherIncome[i]) > 0.6) throw new Error(`CROMPTON other income ${y}`); });
const ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0);
const oin = S.schedules.quarters['Other Income']['Other income normal'];
const ttmOINormal = ['Sep 2025', 'Dec 2025', 'Mar 2026', 'Jun 2026'].reduce((s, q) => s + oin[q], 0); // before exceptional items

// 2) Own one-year-forward P/E since Apr-2021, same sampling as the house forwardSeries (every fifth weekly close), on EPS before
//    exceptional items (base) and on reported EPS (house forwardMedian: sensitivity)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const EPSX = C.epsBeforeExceptional, EPS_REP26 = A.eps[b], EPS_ADJ26 = FY26.epsBeforeExceptional;
const byAdj = { ...Object.fromEntries(Object.entries(EPSX).filter(([k2]) => /^FY\d\d$/.test(k2)).map(([k2, v]) => [2000 + +k2.slice(2), v])) };
F.years.forEach((y, i) => (byAdj[2000 + +y.slice(2, 4)] = F.eps[i]));
const sampled = S.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0);
const fwdAdj = sampled.filter(([d]) => d >= '2021-04-01').map(([d, px]) => [d, Math.round(px / byAdj[fyOf(d)] * 10) / 10]);
const troughAdj = Object.keys(byAdj).map(Number).filter(fy => fy >= 2023 && fy <= 2028).filter(fy => { const prev = [byAdj[fy - 1], byAdj[fy - 2], byAdj[fy - 3]].filter(v => v != null); return !(byAdj[fy] > 0) || byAdj[fy] < 0.5 * Math.max(...prev); });
const FM = forwardMedian('CROMPTON', M);
const stat = s => { const v = s.map(x => x[1]).sort((a, c) => a - c); return { med: medOf(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const HA = stat(fwdAdj), HR = stat(FM.series);
const byFy = {}; fwdAdj.forEach(([d, x]) => (byFy[fyOf(d)] ||= []).push(x));
const medByFy = Object.fromEntries(Object.entries(byFy).map(([k2, v]) => [`FY${String(k2).slice(2)}`, medOf(v)]));
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fy27Now = price / F.eps[0];
// Trailing EPS before exceptional items (year to Jun-2026) = FY26 before exceptional - Q1FY26 + Q1FY27 (no exceptional items in either Q1)
const trailEpsAdj = EPS_ADJ26 - 1.90 + Q1.eps, trailPeAdj = price / trailEpsAdj;

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their five-year medians, excluding Crompton and distorted peers
const PEER_SYMS = D.peers.set, EXCL = Object.keys(D.peers.excluded).filter(s => s !== 'CROMPTON'), USED = PEER_SYMS.filter(s => s !== 'CROMPTON' && !EXCL.includes(s));
const PEERS = peersAsOf(['CROMPTON', ...PEER_SYMS.filter(s => s !== 'CROMPTON'), 'LGEINDIA'], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, key) => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[key] || []);
const medFrom = (sym, from, ch = 'pe', key = 'Price to Earning') => { const v = ser(sym, ch, key).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
const ALLS = [...PEER_SYMS, 'LGEINDIA'];
const MED5 = Object.fromEntries(ALLS.map(s => [s, medFrom(s, s === 'LGEINDIA' ? '2026-01-01' : FROM5)]));
const dr5 = Object.fromEntries(ALLS.map(s => [s, P[s]?.pe && MED5[s] ? (P[s].pe / MED5[s] - 1) * 100 : null]));
const sector = medOf(USED.map(s => dr5[s]));
const sectorAll = medOf(PEER_SYMS.filter(s => s !== 'CROMPTON').map(s => dr5[s]));
const sectorLg = medOf([...USED, 'LGEINDIA'].map(s => dr5[s]));
const k = 1 + sector / 100;
// Regime-break sensitivity (GAM decision 1-Dec: publish on the rule, show the post-break window): the stock de-rated through
// FY26; last 12 months of own forward P/E x the same peers' move against their own 12-month medians.
const W12 = '2025-10-01';
const POST = stat(fwdAdj.filter(x => x[0] >= W12));
const dr12 = Object.fromEntries(USED.map(s => { const m12 = medFrom(s, W12); return [s, P[s]?.pe && m12 ? (P[s].pe / m12 - 1) * 100 : null]; }));
const sector12 = medOf(USED.map(s => dr12[s]));
const own5 = dr5.CROMPTON, ownMed5 = MED5.CROMPTON;
const shortName = s => ({ HAVELLS: 'Havells India', VOLTAS: 'Voltas', BLUESTARCO: 'Blue Star', CROMPTON: 'Crompton Greaves Consumer', WHIRLPOOL: 'Whirlpool of India', POLYCAB: 'Polycab India', LGEINDIA: 'LG Electronics India' }[s] || s);

// 4) Multiples (nearest half-turn): base = own median (EPS before exceptional items) x sector move; bull = no move; bear = 25th pct x move
const MULT = { base: half(HA.med * k), bull: half(HA.med), bear: half(HA.p25 * k) };
const ALT = { post12: half(POST.med * (1 + sector12 / 100)), ownMove: half(HA.med * (1 + own5 / 100)), reported: half(HR.med * k), allFive: half(HA.med * (1 + sectorAll / 100)), withLg: half(HA.med * (1 + sectorLg / 100)) };
const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
// EV/EBITDA cross-check: own trailing EV/EBITDA five-year median x the same move, restated from trailing to Sep-28E EBITDA
const evHist = (S.charts.evEbitda['EV Multiple'] || []).filter(([d, x]) => d >= FROM5 && d <= ASOF && x > 0).map(x => x[1]);
const evMed = medOf(evHist), evP25 = pct(evHist, 0.25);
const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), ebitdaSep28 = sep(F.ebitda), rest = ttmEbitda / ebitdaSep28;
const evMULT = { base: half(evMed * k * rest), bull: half(evMed * rest), bear: half(evP25 * k * rest) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const epsCagrFwd = (Math.pow(F.eps[2] / EPS_ADJ26, 1 / 3) - 1) * 100;

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp);
const medTp = medOf(latest.map(s => s.tp));

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, half, medOf, pct, SA, SQ, QL, b, price, shares, mcap, sep, Q1, FY26, OI,
  SEG, KEYS, segM, segEbit, treas0, ttmOI, ttmOINormal, trailEpsAdj, trailPeAdj, fyOf, EPSX, EPS_REP26, EPS_ADJ26, byAdj, troughAdj, FM, fwdAdj, HA, HR, medByFy, fwdNow, sepNow, fy27Now,
  W12, POST, dr12, sector12, own5, ownMed5,
  PEER_SYMS, EXCL, USED, PEERS, P, MED5, dr5, sector, sectorAll, sectorLg, k, shortName, MULT, ALT, epsSep, evMed, evP25, evMULT, ttmEbitda, ebitdaSep28, rest,
  BM, mv, rating, buyBelow, sellAbove, epsCagrFwd, ST, latest, medTp };

if (require.main === module) {
  console.log('seg margins', KEYS.map(k2 => k2 + ' ' + segM(k2).map(n1).join('/')).join('; '), '| treas0', treas0, 'OI', F.otherIncome.map(n0), 'ttmOI', ttmOI);
  console.log('HA', HA, 'HR', HR, 'FM', FM.median, FM.troughYears, 'troughAdj', troughAdj, 'byFy', medByFy, 'now', n1(fy27Now), n1(fwdNow), n1(sepNow));
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)} (pe ${P[s]?.pe}, med ${MED5[s] && MED5[s].toFixed(1)})`).join(', '));
  console.log('sector', sector.toFixed(2), 'all5', sectorAll.toFixed(2), 'withLg', sectorLg.toFixed(2), 'post', POST, 'sector12', sector12.toFixed(2), 'MULT', MULT, 'ALT', ALT, 'ev', evMed, evP25, rest.toFixed(3), evMULT);
  console.log('epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'buy<', buyBelow, 'sell>', sellAbove, 'F.eps', F.eps);
}
