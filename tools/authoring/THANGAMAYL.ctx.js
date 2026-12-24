// Thangamayil Jewellery initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// LISTING: IPO Jan-2010 (ICRA); first Screener weekly close 19-Feb-2010, so the full since-Apr-2021 window applies.
// PEER SET (TITAN.ctx.js, the first jewellery report; "a jeweller that is a peer of TITAN uses the same six plus TITAN, less
//   itself"): TITAN, KALYANKJIL + the DMART.ctx.js retail set DMART, TRENT, METROBRAND, BATAINDIA, PAGEIND. Thangamayil is not
//   in the set, so all seven are used. Not usable: SENCO (listed Jul-2023, no five-year median), PCJEWELLER (loss years FY22-24).
//   Sensitivity rows: jewellery only (TITAN, KALYANKJIL), retail only, with SENCO and PCJEWELLER.
// METHOD: base = own one-year-forward P/E median since Apr-2021 (house forwardMedian, trough years left out: none) x (1 + sector
//   move), nearest half-turn. Sector move = median of the seven peers' trailing P/E at the 30-Sep-2026 close vs their five-year
//   median (Screener 'Price to Earning', 30-Sep-2021 to 30-Sep-2026). Bull = no move; bear = 25th percentile x move.
// EARNINGS BREAK (flag, 14-Dec note): EPS went from Rs38 (FY25) to Rs113 (FY26). That is not a turnaround under the 24-Nov rule
//   (FY25 EPS was normal, not a loss or near zero), so the since-Apr-2021 window stands (HBLENGINE / KIRLOSBROS precedent). But
//   the realised-EPS forward P/E is very low for dates whose forward year is FY26 (the market did not foresee the gold-price
//   jump), which drags the median down. Post-break windows (since Apr-2025; last 12 months) with same-window peer moves, a median
//   without the FY26-forward dates, and the trailing-P/E view are sensitivity rows. Gold-price gains are not exceptional items
//   (the gRevlimid windfall rule, PLAYBOOK §7c), and FY26 gains are not disclosed in total, so no ex-gains median (gap).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'THANGAMAYL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'THANGAMAYL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'THANGAMAYL', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FIVE = '2021-09-30', BRK = '2025-04-01', L12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), sq = q => SQ.find(r => r.q === q);
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, BS = C.balanceMar26, CF = C.cashflow;

// 1) Grams x realisation build reproduces model revenue growth
const BL = AJ.build;
const build = F.years.map((y, i) => ({ y, g: BL.gramGrowth[i], r: BL.realisationGrowth[i], tot: ((1 + BL.gramGrowth[i] / 100) * (1 + BL.realisationGrowth[i] / 100) - 1) * 100 }));
build.forEach((x, i) => { if (Math.abs(x.tot - F.salesGrowth[i]) > 0.5) throw new Error(`THANGAMAYL build ${x.y}: ${x.tot.toFixed(1)}% vs model ${F.salesGrowth[i].toFixed(1)}%`); });
let kg = FY26.goldKg; const kgPath = F.years.map((_, i) => (kg *= 1 + BL.gramGrowth[i] / 100));
const finDebt26 = BS.borrowingsTotal + BS.leaseLiabilities - BS.goldMetalLoan, liquid26 = BS.cash + BS.otherBank, netDebt26 = finDebt26 - liquid26;

// 2) Own forward P/E: house function (base) and every weekly close (chart, windows)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const FM = forwardMedian('THANGAMAYL', M);
const HS = FM.series, hv = HS.map(x => x[1]);
const HA = { med: FM.median, p25: pct(hv, 0.25), p75: pct(hv, 0.75), min: Math.min(...hv), max: Math.max(...hv), n: hv.length };
const epsRep = {};
const pl = S.tables['profit-loss']; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = M.price.series.filter(([d]) => d <= ASOF); if (weekly.at(-1)[0] < ASOF) weekly.push([ASOF, price]);
const fwdAll = weekly.map(([d, p]) => [d, epsRep[fyOf(d)] > 0 ? Math.round(p / epsRep[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= '2021-04-01');
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], min: v[0], max: v.at(-1), n: v.length }; };
const OWNW = stat(fwdAll, '2021-04-01'), POST = stat(fwdAll, BRK), OWN12 = stat(fwdAll, L12);
const EXFY26 = stat(fwdAll.filter(([d]) => fyOf(d) !== 2026), '2021-04-01'); // without dates whose forward year is FY26
const byFY = fy => stat(fwdAll.filter(([d]) => fyOf(d) === fy), '2021-04-01');
const trailHist = (S.charts.pe['Price to Earning'] || []).filter(([d, x]) => d >= FIVE && d <= ASOF && x > 0).map(x => x[1]);
const trail5 = medOf(trailHist);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);

// 3) Sector move (five-year) and same-window moves for the sensitivity rows
const SET = D.peers.set, NOTU = Object.keys(D.peers.notUsed), ALLS = ['THANGAMAYL', ...SET, ...NOTU];
const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.pe?.['Price to Earning'] || [];
const medFrom = (sym, from) => { const v = ser(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
const mvFrom = from => Object.fromEntries(ALLS.map(s => { const m = medFrom(s, from); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; }));
const dr5 = mvFrom(FIVE), drB = mvFrom(BRK), dr12 = mvFrom(L12), MED5 = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FIVE)]));
const sectorDr = medOf(SET.map(s => dr5[s])), k = 1 + sectorDr / 100;
const sens = { jewellery: medOf(['TITAN', 'KALYANKJIL'].map(s => dr5[s])), retail: medOf(SET.slice(2).map(s => dr5[s])), withNotUsed: medOf([...SET, ...NOTU].map(s => dr5[s])), post: medOf(SET.map(s => drB[s])), last12: medOf(SET.map(s => dr12[s])) };
const shortName = s => ({ THANGAMAYL: 'Thangamayil', TITAN: 'Titan', KALYANKJIL: 'Kalyan Jewellers', DMART: 'DMart', TRENT: 'Trent', METROBRAND: 'Metro Brands', BATAINDIA: 'Bata India', PAGEIND: 'Page Industries', SENCO: 'Senco Gold', PCJEWELLER: 'PC Jeweller' }[s] || s);

// 4) Multiples (nearest half-turn)
const MULT = { base: half(HA.med * k), bull: half(HA.med), bear: half(HA.p25 * k) };
const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
const ALT = { post: half(POST.med * (1 + sens.post / 100)), last12: half(OWN12.med * (1 + sens.last12 / 100)), exFy26: half(EXFY26.med * k), weekly: half(OWNW.med * k),
  jewellery: half(HA.med * (1 + sens.jewellery / 100)), retail: half(HA.med * (1 + sens.retail / 100)), withNotUsed: half(HA.med * (1 + sens.withNotUsed / 100)), trailing: half(trail5 * k) };

// EV/EBITDA cross-check: own forward EV/EBITDA since Apr-2021. EV = price x shares of the last reported year + that year-end's net
// financial debt (borrowings incl. leases less cash; gold metal loans removed where disclosed: Mar-25, Mar-26), / next year's EBITDA.
const GML = { 2025: BS.goldMetalLoanMar25, 2026: BS.goldMetalLoan };
const ebBy = {}, ndBy = {}, shBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (GML[y] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; });
F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fwdEv = weekly.filter(([d]) => d >= '2021-04-01').map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
const EVS = stat(fwdEv, '2021-04-01');
const evMULT = { base: half(EVS.med * k), bull: half(EVS.med), bear: half(EVS.p25 * k) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
const ST = D.street.brokers, current = ST.filter(s => !s.pre && s.tp), medTp = medOf(current.map(s => s.tp)), bob = current[0];
const px = S.charts.price.Price.filter(([d]) => d <= ASOF), pxYr = px.filter(([d]) => d >= '2025-09-30').map(x => x[1]);
const hi52 = Math.max(...pxYr), lo52 = Math.min(...pxYr);

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FIVE, BRK, L12, n0, n1, pc, pc1, half, pct, medOf, SA, SQ, sa, sq, b, price, shares, mcap, sep,
  Q1, FY26, BS, CF, BL, build, kgPath, finDebt26, liquid26, netDebt26, fyOf, FM, HS, HA, epsRep, fwdAll, OWNW, POST, OWN12, EXFY26, byFY, trail5, trailEps, trailPe, fwd27, fwdNow, sepNow,
  SET, NOTU, PEERS, P, dr5, drB, dr12, MED5, sectorDr, k, sens, shortName, MULT, epsSep, tpAt, ALT, fwdEv, EVS, evMULT, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, current, medTp, bob, hi52, lo52 };

if (require.main === module) {
  console.log('build', build.map(x => `${x.y} ${x.tot.toFixed(2)}`).join(' '), 'model', F.salesGrowth.map(n1).join('/'), 'kg', kgPath.map(n0), 'netDebt26', n1(netDebt26));
  console.log('house', HA, 'trough', FM.troughYears, 'weekly', OWNW, 'post', POST, '12m', OWN12, 'exFY26', EXFY26, 'trail5', trail5, 'trailPe', n1(trailPe), n1(trailEps));
  console.log('byFY', [2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow));
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${P[s]?.pe}/${MED5[s]} ${v?.toFixed(1)}`).join(', '), '| sector', sectorDr.toFixed(2), 'sens', JSON.stringify(Object.fromEntries(Object.entries(sens).map(([a, v]) => [a, +v.toFixed(1)]))));
  console.log('MULT', MULT, 'ALT', ALT, 'EV', EVS, evMULT, 'epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'scen', SC.bull.tp, SC.bear.tp, 'hi/lo', hi52, lo52);
}
