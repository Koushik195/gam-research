// Titan Company initiation: shared context for the Part B files. Loads the research JSONs and the built model, checks the
// segment build (segment EBIT on the company's basis = model EBITDA - depreciation + other income) and derives the P/E and
// EV/EBITDA multiples (house rule, PLAYBOOK §4 and §7c) once. As of 30-Sep-2026 (Q1FY27 basis).
//
// CONSUMER DURABLES, JEWELLERY PEER SET (first consumer-durables report, batch B42; later jewellery reports match it):
//   natural set: listed jewellers. Usable: KALYANKJIL only (TITAN excludes itself). Not usable: SENCO (listed Jul-2023, no
//             five-year median; FY26 profit 3.6x on gold gains), PCJEWELLER (losses FY22-24, over half its P/E series negative),
//             THANGAMAYL (small regional jeweller; FY26 profit 3x on gold inventory gains distorts its trailing P/E).
//   widened:  one usable name is too thin, so under the 'thin peer sets' rule the set is widened to the next-closest group the
//             market uses for Titan, the listed retail set at the top of DMART.ctx.js (Emkay's note benchmarks Titan against
//             DMart and Trent): KALYANKJIL + DMART, TRENT, METROBRAND, BATAINDIA, PAGEIND. Retail-set exclusions as in
//             DMART.ctx.js: ABFRL (losses, demerged), SHOPERSTOP (near-zero profit), VMM (listed Dec-2024).
//   method:   base multiple = Titan's own one-year-forward P/E median since Apr-2021 (forwardMedian, trough years left out)
//             x (1 + sector move), nearest half-turn. Sector move = median of the six peers' trailing P/E at the 30-Sep-2026
//             close vs their own five-year median (Oct-2021 to Sep-2026, Screener 'Price to Earning'): -29.6% (KALYANKJIL
//             -11.5, DMART -21.8, TRENT -47.3, METROBRAND -29.1, BATAINDIA -30.3, PAGEIND -30.1). Sensitivity rows only:
//             jewellery alone (-11.5%), retail alone (-30.1%), with THANGAMAYL (-29.1%). Bull = no de-rating; bear = 25th
//             percentile of the own series, de-rated. A jeweller that is a peer of TITAN uses the same six plus TITAN, less itself.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TITAN', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TITAN.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'TITAN', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), sq = q => SQ.find(r => r.q === q);
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, BS = C.balanceMar26, DM = C.damas;

// 1) Segment build on the company's basis: sum of segment EBIT - corporate cost = model EBITDA - depreciation + other income
const SEG = AJ.segments.map(s => ({ key: s.key, name: s.name, rev: F.seg[s.key].revenue, ebit: F.seg[s.key].adjEbitda, growth: s.growth, margin: s.marginPct, base: s.base }));
const seg = k => SEG.find(s => s.key === k);
const segEbit = F.years.map((_, i) => SEG.reduce((t, s) => t + s.ebit[i], 0));
const ebitCo = F.years.map((_, i) => segEbit[i] - AJ.corpCost[i]); // EBIT as the company reports it (incl. other income)
ebitCo.forEach((e, i) => { const m = F.ebitda[i] - F.dep[i] + F.otherIncome[i]; if (Math.abs(e - m) > 1) throw new Error(`TITAN segment EBIT ${n0(e)} != model ${n0(m)} in ${F.years[i]}: run node tools/authoring/TITAN.val.js`); });
const exBullion = F.years.map((_, i) => F.sales[i] - seg('bullion').rev[i] + F.otherIncome[i]); // total income excl. bullion (company basis: incl. other income)
const jwlRev = F.years.map((_, i) => seg('jwlIn').rev[i] + seg('jwlIntl').rev[i]), jwlEbit = F.years.map((_, i) => seg('jwlIn').ebit[i] + seg('jwlIntl').ebit[i]);
const ttmOI = S.schedules.quarters['Other Income']['Other income normal'], ttmOIsum = ['Sep 2025', 'Dec 2025', 'Mar 2026', 'Jun 2026'].reduce((t, q) => t + ttmOI[q], 0);
const liquid = BS.cash + BS.otherBank + BS.currentInvestments + BS.nonCurrentInvestments;
const finDebt = BS.borrowingsLong + BS.borrowingsShort, netDebt26 = finDebt - liquid, netDebtLeases26 = netDebt26 + BS.leaseLiabilities;

// 2) Forward P/E history: house function on reported EPS and our forecasts (base). Sensitivity: EPS before the FY26
// exceptional charge (₹101 cr) and before the ₹407 cr customs-duty inventory gain inside FY27E.
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const FM = forwardMedian('TITAN', M);
const HS = FM.series, hv = HS.map(x => x[1]);
const HA = { med: FM.median, p25: pct(hv, 0.25), p75: pct(hv, 0.75), min: Math.min(...hv), max: Math.max(...hv) };
const byFy = {}; HS.forEach(([d, v]) => (byFy[fyOf(d)] ||= []).push(v));
const eps26x = A.eps[b] + 101 * (1 - 0.252) / shares, eps27x = F.eps[0] - Q1.dutyGain.total * (1 - AJ.taxRate[0] / 100) / shares;
const exHS = HS.map(([d, v]) => [d, fyOf(d) === 2026 ? v * A.eps[b] / eps26x : fyOf(d) === 2027 ? v * F.eps[0] / eps27x : v]);
const medExOneOff = pct(exHS.map(x => x[1]), 0.5);
const two = pct(HS.filter(([d]) => d >= '2024-10-01').map(x => x[1]), 0.5);
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs five-year median (PLAYBOOK §7c), excluding TITAN
const PEER_SYMS = D.peers.set;
const PEERS = peersAsOf(['TITAN', ...PEER_SYMS], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const med5 = sym => { const X = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')); return medOf((X.charts?.pe?.['Price to Earning'] || []).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1])); };
const MED5 = Object.fromEntries(['TITAN', ...PEER_SYMS].map(s => [s, med5(s)]));
const derate = Object.fromEntries(['TITAN', ...PEER_SYMS].map(s => [s, P[s].pe && MED5[s] ? (P[s].pe / MED5[s] - 1) * 100 : null]));
const EXCL = Object.keys(D.peers.excluded), USED = PEER_SYMS.filter(s => !EXCL.includes(s));
const sectorDr = medOf(USED.map(s => derate[s]));
const sens = { jewellery: derate.KALYANKJIL, retail: medOf(USED.filter(s => s !== 'KALYANKJIL').map(s => derate[s])), withThanga: medOf([...USED, 'THANGAMAYL'].map(s => derate[s])) };
const k = 1 + sectorDr / 100;
const shortName = s => ({ TITAN: 'Titan', KALYANKJIL: 'Kalyan Jewellers', DMART: 'DMart', TRENT: 'Trent', METROBRAND: 'Metro Brands', BATAINDIA: 'Bata India', PAGEIND: 'Page Industries', THANGAMAYL: 'Thangamayil', SENCO: 'Senco Gold', PCJEWELLER: 'PC Jeweller', VMM: 'Vishal Mega Mart', ABFRL: 'Aditya Birla Fashion', SHOPERSTOP: 'Shoppers Stop' }[s] || s);

// 4) Multiples (derived, nearest half-turn): P/E primary; EV/EBITDA cross-check on the own trailing median since Apr-2021
const MULT = { base: half(HA.med * k), bull: half(HA.med), bear: half(HA.p25 * k) };
const evHist = (S.charts.evEbitda['EV Multiple'] || []).filter(([d, x]) => d >= '2021-04-01' && d <= ASOF && x > 0).map(x => x[1]);
const evMed = pct(evHist, 0.5), evP25 = pct(evHist, 0.25);
const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), ebitdaSep28 = sep(F.ebitda);
const evConv = ttmEbitda / ebitdaSep28; // trailing (year to Jun-26) to Sep-28E
const evMULT = { base: half(evMed * k * evConv), bull: half(evMed * evConv), bear: half(evP25 * k * evConv) };
const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const epsCagrFwd = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;

// Street as it stood on 30-Sep-2026: named targets issued after the Q1FY27 results (7 to 17 Aug 2026)
const ST = D.street.brokers, postQ1 = ST.filter(s => s.tp && !s.pre);
const medTp = medOf(postQ1.map(s => s.tp));
const px = S.charts.price.Price.filter(([d]) => d <= ASOF), pxYr = px.filter(([d]) => d >= '2025-09-30').map(x => x[1]);
const hi52 = Math.max(...pxYr), lo52 = Math.min(...pxYr), ath = Math.max(...px.map(x => x[1]));

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, pc, pc1, half, pct, medOf, SA, SQ, sa, sq, b, price, shares, mcap, sep, Q1, FY26, BS, DM,
  SEG, seg, segEbit, ebitCo, exBullion, jwlRev, jwlEbit, ttmOIsum, liquid, finDebt, netDebt26, netDebtLeases26, fyOf, FM, HS, HA, byFy, eps26x, eps27x, medExOneOff, two, fwdNow, sepNow,
  PEER_SYMS, PEERS, P, MED5, derate, EXCL, USED, sectorDr, sens, k, shortName,
  MULT, evMed, evP25, evMULT, evConv, ttmEbitda, ebitdaSep28, epsSep, BM, mv, rating, buyBelow, sellAbove, epsCagrFwd, ST, postQ1, medTp, hi52, lo52, ath };

if (require.main === module) {
  console.log('exBullion', exBullion.map(n0), 'jwl', jwlRev.map(n0), jwlEbit.map(n0), 'ebitCo', ebitCo.map(n0), 'ttmOI', ttmOIsum, 'netDebt26', n0(netDebt26), 'incl leases', n0(netDebtLeases26));
  console.log('house', HA, 'trough', FM.troughYears, 'medianAll', FM.medianAll, 'exOneOff', medExOneOff, 'two', two, 'eps26x', n1(eps26x), 'eps27x', n1(eps27x));
  console.log('byFy', Object.entries(byFy).map(([f, v]) => `${f}:${medOf(v).toFixed(1)}(${v.length})`).join(' '));
  console.log('derate', Object.entries(derate).map(([s, v]) => `${s} ${P[s].pe}/${MED5[s]} ${v?.toFixed(1)}`).join(', '), 'sector', sectorDr.toFixed(2), 'sens', JSON.stringify(sens));
  console.log('MULT', MULT, 'ev', evMed, evP25, evConv.toFixed(3), evMULT, 'epsSep', epsSep, 'tp', V.tp, 'upside', V.upside.toFixed(1), rating, 'medTp', medTp, 'n', postQ1.length, 'fwdNow', n1(fwdNow), n1(sepNow), 'hi/lo', hi52, lo52, ath);
  console.log('methods', BM.map(m => [m.key, Math.round(m.value)]), 'buyBelow', buyBelow, 'sellAbove', sellAbove, 'eps', F.eps.map(n1), 'pat', F.pat.map(Math.round), 'scen', SC.bull.tp, SC.bear.tp);
}
