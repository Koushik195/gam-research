// Bata India initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// PEER SET: the house retail set from DMART.ctx.js (DMART, TRENT, METROBRAND, BATAINDIA, PAGEIND; ABFRL, SHOPERSTOP, VMM
// excluded there). For a report ON Bata, Bata is excluded, so the sector move is the median of DMART, TRENT, METROBRAND and
// PAGEIND (trailing P/E at the 30-Sep-2026 close vs each one's five-year median, Oct-2021 to Sep-2026, Screener series).
// Footwear sub-set (METROBRAND, RELAXO, CAMPUS) = sensitivity only: Campus listed May-2022 (no five-year history), so only two
// usable names (thin-peer rule). VMM (listed Dec-2024) = sensitivity only.
//
// OWN MULTIPLE (PLAYBOOK §4/§7c): median one-year-forward P/E, Apr-2021 to 30-Sep-2026. Reported EPS carries large exceptional
// items (FY24 VRS Rs40.9 cr; FY25 Faridabad land gain Rs134.0 cr less VRS Rs10.8 cr; FY26 VRS and labour codes Rs49.0 cr).
// House practice (A18; HAVELLS, VOLTAS): base on EPS before exceptional items, trough rule applied on that basis (no trough
// years: FY26 Rs13.3 is above half of FY23's Rs25.1). The house function on reported EPS (FY26 a trough) is a sensitivity row.
// Regime break (1-Dec decision): the stock de-rated from ~60-70x to ~35x forward through FY26; publish on the rule, show the
// last-12-months window x the same peers' 12-month move as a sensitivity row, and flag it.
const fs = require('fs');
const path = require('path');
const { forwardMedian, forwardSeries } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BATAINDIA', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BATAINDIA.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'BATAINDIA', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM5 = '2021-09-30', W12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2;
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), sq = q => SQ.find(r => r.q === q);
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2;
const Q1 = C.q1fy27, FY26 = C.fy26, BS = C.balanceMar26, OI26 = C.otherIncomeFY26, GP = C.groupPayments;

// 1) Channel build reproduces model revenue; FY27 dividend = Rs9 final + Rs25 interim
const BL = AJ.build;
const build = (() => { let r = BL.base.retail, nr = BL.base.nonRetail, fr = BL.base.franchise;
  return F.years.map((y, i) => { r *= 1 + BL.retailGrowth[i] / 100; nr *= 1 + BL.nonRetailGrowth[i] / 100; fr += BL.franchiseAdds[i];
    return { y, retail: r, nonRetail: nr, other: BL.base.other, franchise: fr, rev: r + nr + BL.base.other }; }); })();
const consAdj = A.sales[b] - (BL.base.retail + BL.base.nonRetail + BL.base.other); // consolidated less standalone (Rs0.1 cr)
build.forEach((r, i) => { if (Math.abs((r.rev + consAdj) / F.sales[i] - 1) > 0.002) throw new Error(`BATAINDIA channel build ${r.y}: ${n0(r.rev)} vs model ${n0(F.sales[i])}`); });
if (Math.abs(F.dps[0] - 34) > 0.3) throw new Error(`BATAINDIA FY27E DPS ${F.dps[0]} != Rs34 (Rs9 final + Rs25 interim): fix payout[0]`);
const ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0);
const cashMar26 = BS.cash + BS.otherBank + BS.longDeposits + BS.currentInvestments;

// 2) Own one-year-forward P/E since Apr-2021: house series (reported EPS) and the same points on EPS before exceptional items
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const REP = Object.fromEntries(SA.map(r => [2000 + +r.fy.slice(2), r.eps])), ADJ = Object.fromEntries(SA.map(r => [2000 + +r.fy.slice(2), r.epsBeforeExceptional]));
F.years.forEach((y, i) => { REP[2000 + +y.slice(2, 4)] = F.eps[i]; ADJ[2000 + +y.slice(2, 4)] = F.eps[i]; });
const troughAdj = fy => { const pk = Math.max(...[ADJ[fy - 1], ADJ[fy - 2], ADJ[fy - 3]].filter(v => v != null)); return !(ADJ[fy] > 0) || ADJ[fy] < 0.5 * pk; };
const FM = forwardMedian('BATAINDIA', M);
const house = forwardSeries('BATAINDIA', M, 'eps').filter(([d]) => d >= '2021-04-01');
const fwdAdj = house.map(([d, x]) => [d, Math.round(x * REP[fyOf(d)] / ADJ[fyOf(d)] * 10) / 10]).filter(([d]) => !troughAdj(fyOf(d)));
const troughAdjYears = [...new Set(house.filter(([d]) => troughAdj(fyOf(d))).map(([d]) => `FY${String(fyOf(d)).slice(2)}`))];
const stat = s => { const v = s.map(x => x[1]).sort((a, c) => a - c); return { med: medOf(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const HA = stat(fwdAdj), HR = stat(FM.series);
const byFy = {}; fwdAdj.forEach(([d, x]) => (byFy[fyOf(d)] ||= []).push(x));
const medByFy = Object.fromEntries(Object.entries(byFy).map(([k2, v]) => [`FY${String(k2).slice(2)}`, medOf(v)]));
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: retail peers ex-Bata, trailing P/E at the 30-Sep close vs five-year medians
const PEER_SYMS = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = PEER_SYMS.filter(s => !EXCL.includes(s));
const FW = D.peers.footwear, ALLS = ['BATAINDIA', ...PEER_SYMS, ...FW.filter(s => !PEER_SYMS.includes(s))];
const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = sym => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.pe?.['Price to Earning'] || []);
const medFrom = (sym, from) => { const v = ser(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
const MED5 = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FROM5)]));
const dr5 = Object.fromEntries(ALLS.map(s => [s, P[s]?.pe && MED5[s] ? (P[s].pe / MED5[s] - 1) * 100 : null]));
const sector = medOf(USED.map(s => dr5[s])), k = 1 + sector / 100;
const sens = { footwear: medOf(FW.map(s => dr5[s])), retailFootwear: medOf([...new Set([...USED, ...FW])].map(s => dr5[s])), withVmm: medOf([...USED, 'VMM'].map(s => dr5[s])),
  exTrent: medOf(USED.filter(s => s !== 'TRENT').map(s => dr5[s])), withBata: medOf(['BATAINDIA', ...USED].map(s => dr5[s])) };
// Regime-break sensitivity: own last-12-months forward P/E x the same peers' move against their 12-month medians
const POST = stat(fwdAdj.filter(x => x[0] >= W12));
const dr12 = Object.fromEntries(USED.map(s => { const m12 = medFrom(s, W12); return [s, P[s]?.pe && m12 ? (P[s].pe / m12 - 1) * 100 : null]; }));
const sector12 = medOf(USED.map(s => dr12[s]));
const own5 = dr5.BATAINDIA;
const shortName = s => ({ BATAINDIA: 'Bata India', DMART: 'DMart', TRENT: 'Trent', METROBRAND: 'Metro Brands', PAGEIND: 'Page Industries', ABFRL: 'Aditya Birla Fashion', SHOPERSTOP: 'Shoppers Stop', VMM: 'Vishal Mega Mart', RELAXO: 'Relaxo Footwears', CAMPUS: 'Campus Activewear' }[s] || s);

// 4) Multiples (nearest half-turn): base = adjusted own median x sector move; bull = no move; bear = 25th percentile x move
const MULT = { base: half(HA.med * k), bull: half(HA.med), bear: half(HA.p25 * k) };
const ALT = { reported: half(HR.med * k), post12: half(POST.med * (1 + sector12 / 100)), footwear: half(HA.med * (1 + sens.footwear / 100)), retailFootwear: half(HA.med * (1 + sens.retailFootwear / 100)),
  withVmm: half(HA.med * (1 + sens.withVmm / 100)), exTrent: half(HA.med * (1 + sens.exTrent / 100)), ownMove: half(HA.med * (1 + own5 / 100)) };
const peM = bl => bl.methods.find(m => m.key === 'pe').metric;
const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
const evHist = (S.charts.evEbitda?.['EV Multiple'] || []).filter(([d, x]) => d >= FROM5 && d <= ASOF && x > 0).map(x => x[1]);
const evMed = medOf(evHist), evP25 = pct(evHist, 0.25);
const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), ebitdaSep28 = sep(F.ebitda), rest = ttmEbitda / ebitdaSep28;
const evMULT = { base: half(evMed * k * rest), bull: half(evMed * rest), bear: half(evP25 * k * rest) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const epsCagrFwd = (Math.pow(F.eps[2] / sa('FY26').epsBeforeExceptional, 1 / 3) - 1) * 100;
const ST = D.street.brokers, postQ1 = ST.filter(s => !s.pre && s.tp), medTp = medOf(postQ1.map(s => s.tp));
const tpAt = m => Math.round(m * epsSep.base / 10) * 10;
const px = S.charts.price.Price.filter(([d]) => d <= ASOF), pxYr = px.filter(([d]) => d >= '2025-09-30').map(x => x[1]);
const hi52 = Math.max(...pxYr), lo52 = Math.min(...pxYr);

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, W12, n0, n1, n2, pc, pc1, half, medOf, pct, SA, SQ, sa, sq, b, price, shares, mcap, sep, Q1, FY26, BS, OI26, GP,
  BL, build, consAdj, ttmOI, cashMar26, fyOf, REP, ADJ, FM, house, fwdAdj, troughAdjYears, HA, HR, medByFy, fwdNow, sepNow, trailEps, trailPe,
  PEER_SYMS, EXCL, USED, FW, PEERS, P, MED5, dr5, sector, k, sens, POST, dr12, sector12, own5, shortName, MULT, ALT, epsSep, evMed, evP25, evMULT, ttmEbitda, ebitdaSep28, rest,
  BM, mv, rating, buyBelow, sellAbove, epsCagrFwd, ST, postQ1, medTp, tpAt, hi52, lo52 };

if (require.main === module) {
  console.log('build', build.map(r => [r.y, n0(r.retail), n0(r.nonRetail), r.franchise, n0(r.rev)].join(' ')).join(' | '), 'model', F.sales, 'dps', F.dps, 'ttmOI', ttmOI);
  console.log('HA', HA, 'HR', HR, 'house', FM.median, FM.troughYears, 'adjTrough', troughAdjYears, 'byFy', medByFy, 'now', n1(fwdNow), n1(sepNow), 'trail', n1(trailPe));
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)} (pe ${P[s]?.pe}, med ${MED5[s] && MED5[s].toFixed(1)})`).join(', '));
  console.log('sector', sector.toFixed(2), 'sens', JSON.stringify(Object.fromEntries(Object.entries(sens).map(([a, v]) => [a, v.toFixed(2)]))), 'POST', POST.med, 'sector12', sector12.toFixed(2), 'dr12', JSON.stringify(dr12));
  console.log('MULT', MULT, 'ALT', ALT, 'ev', evMed, evP25, rest.toFixed(3), evMULT, 'epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'scen', SC.bull.tp, SC.bear.tp, 'hi/lo', hi52, lo52);
}
