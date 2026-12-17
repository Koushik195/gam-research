// Cello World initiation: shared context for Part A (CELLO.js) and Part B (research.js, part2-6). As of 30-Sep-2026 (Q1FY27 basis).
//
// PEER SET (set here; the first housewares report): Cello's three businesses.
//   Housewares / kitchen: HAWKINCOOK, BOROLTD (Borosil Ltd), LAOPALA used; TTKPRESTIG excluded as trough-distorted (FY25 EPS Rs8.21
//     below half the FY22 peak Rs21.99; the VOLTAS rule in HAVELLS.ctx.js); STOVEKRAFT excluded (Screener's annual history lacks
//     FY22-FY25 and trailing earnings collapsed in 2026, P/E ~20x -> 63-66x, move +149%).
//   Writing instruments: DOMS, FLAIR, LINC (DOMS and FLAIR listed Dec-2023, so they cover Cello's whole window).
//   Moulded furniture: NILKAMAL.
//   Base = all seven usable names (each sub-set has three or fewer names); housewares-only, writing-only, with TTK Prestige, and the
//   appliances set (HAVELLS.ctx.js: HAVELLS, BLUESTARCO, WHIRLPOOL, POLYCAB) are sensitivity rows. Cello excludes itself.
// RECENT LISTING: listed 6-Nov-2023, so the own window starts 1-Dec-2023 (IPO weeks skipped; SYRMA / KAYNES / BIKAJI practice), on
//   every weekly close plus the as-of close; the sector move is the peers' P/E at the 30-Sep-2026 close vs their own medians over the
//   SAME window (A21 rule). Trough test: none. Not a turnaround. Regime break (1-Dec decision): a steep stock-specific de-rating
//   (own -42.7% vs peers -18.3%); published on the rule, flagged, last-12-months and post-Apr-2025 windows as sensitivity rows.
// Derivations in CELLO.mult.js; this file adds the model, the segment build check, the street, the rating and text helpers.
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const X = require('./CELLO.mult');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CELLO', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AS0 = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CELLO.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CELLO', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rs = t => String(t ?? '').replace(/Rs ?(?=[0-9])/g, '₹');
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${MON[+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), sq = q => SQ.find(r => r.q === q);
const b = A.labels.length - 1, ix = l => A.labels.indexOf(l); // FY26
const price = M.price.last, shares = F.shares, SH_ASOF = C.shares.asOfCr, mcap = price * SH_ASOF;
if (price !== 325.55 || M.price.lastDate !== ASOF) throw new Error(`CELLO: price ${price} on ${M.price.lastDate}, expected the Rs325.55 NSE close on ${ASOF}`);
if (Math.abs(shares - SH_ASOF) > 0.01) throw new Error(`CELLO: model shares ${shares} vs post-scheme ${SH_ASOF}; check CELLO.patch.js`);
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, Q1P = C.q1fy26, FY26 = C.fy26, FY25 = C.fy25, GU = C.guidance, CAP = C.capacity, GV = C.governance;

// 1) Segment build reproduces model revenue
const BL = AS0.businessLines, LINES = ['consumerware', 'writing', 'furniture'];
const build = F.years.map((y, i) => { const r = { y }; for (const l of LINES) r[l] = BL.base[l] * BL.growth[l].slice(0, i + 1).reduce((p, g) => p * (1 + g / 100), 1); r.rev = LINES.reduce((s, l) => s + r[l], 0); return r; });
build.forEach((r, i) => { if (Math.abs(r.rev / F.sales[i] - 1) > 0.002) throw new Error(`CELLO build ${r.y}: ${n0(r.rev)} vs model ${n0(F.sales[i])}`); });
const netCash26 = (A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0);
const oiTtm = 13.6 + 16.59 + 7.62 + 18.09; // Screener 'other income normal', Sep-25..Jun-26 quarters

// 2) Valuation outputs
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const PEM = AS.valuation.blend.methods.find(m => m.key === 'pe'), EVA = AS.valuation.blend.methods.find(m => m.key === 'ev');
const MULT = X.MULT.pe, EVM = X.MULT.ev;
for (const kk of ['base', 'bull', 'bear']) if (PEM.multiple[kk] !== MULT[kk] || EVA.multiple[kk] !== EVM[kk]) throw new Error('CELLO: multiples differ from CELLO.mult.js; run node tools/authoring/CELLO.val.js');
const sm = (kase, key) => (kase === 'base' ? V : SC[kase]).blend.methods.find(m => m.key === key);
const epsSep = { base: mv('pe').metric, bull: sm('bull', 'pe').metric, bear: sm('bear', 'pe').metric };
const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / epsSep.base, peFY26 = price / A.eps[b];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0);
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100, revCagr = (Math.pow(F.sales[2] / A.sales[b], 1 / 3) - 1) * 100;

// 3) Street (standing on 30-Sep-2026)
const ST = D.street.brokers.filter(s => s.date <= ASOF), withTp = ST.filter(s => s.tp), medTp = X.medI(withTp.map(s => s.tp));
const br = nm => ST.find(s => s.broker.startsWith(nm)), mosl = br('Motilal'), pl = br('PL'), isec = br('ICICI'), kotak = br('Kotak');
const atOurs = s => { const x = parseFloat(s.multiple); return x && /FY28/.test(s.on || '') ? Math.round(x * F.eps[1] / 5) * 5 : null; };

// 4) Peers (as-of table) and price history
const PEERS = D.peers.table.map(s => X.P[s]).filter(Boolean), P = X.P;
const shortName = s => ({ CELLO: 'Cello World', HAWKINCOOK: 'Hawkins Cookers', BOROLTD: 'Borosil', LAOPALA: 'La Opala RG', TTKPRESTIG: 'TTK Prestige', STOVEKRAFT: 'Stove Kraft', DOMS: 'DOMS Industries', FLAIR: 'Flair Writing', LINC: 'Linc', NILKAMAL: 'Nilkamal', HAVELLS: 'Havells', BLUESTARCO: 'Blue Star', WHIRLPOOL: 'Whirlpool India', POLYCAB: 'Polycab' }[s] || s);
const moveOf = s => X.ROWS.pe.find(r => r.s === s), moveTxt = s => `${shortName(s)} ${pc1(moveOf(s).move)}`;
const px = S.charts.price.Price.filter(([d]) => d <= ASOF), pxYr = px.filter(([d]) => d >= '2025-09-30').map(x => x[1]);
const hi52 = Math.max(...pxYr, price), lo52 = Math.min(...pxYr, price), peakPx = Math.max(...px.map(x => x[1]));
const yearAgo = px.find(([d]) => d >= '2025-09-30')[1], chg12m = (price / yearAgo - 1) * 100;
const SRC = 'Cello World annual report FY26, investor presentations and call transcripts; Screener.in; GAM Research';

module.exports = { fs, path, ROOT, RD, C, D, SG, AS0, M, S, X, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, rs, shortDate, SA, SQ, sa, sq, b, ix, price, shares, SH_ASOF, mcap, sep,
  Q1, Q1P, FY26, FY25, GU, CAP, GV, BL, LINES, build, netCash26, oiTtm, BM, mv, PEM, EVA, MULT, EVM, epsSep, tpAt, fwd27, fwdNow, sepNow, peFY26, trailEps, rating, ruleText, buyBelow, sellAbove,
  epsCagr, revCagr, ST, withTp, medTp, br, mosl, pl, isec, kotak, atOurs, PEERS, P, shortName, moveOf, moveTxt, hi52, lo52, peakPx, yearAgo, chg12m, SRC };

if (require.main === module) {
  console.log('build', build.map(r => `${r.y} ${n0(r.consumerware)}+${n0(r.writing)}+${n0(r.furniture)}=${n0(r.rev)}`).join(' | '), 'netCash26', n1(netCash26), 'oiTtm', n1(oiTtm));
  console.log('TP', V.tp, n1(V.upside), rating, 'bull', SC.bull.tp, 'bear', SC.bear.tp, 'methods', BM.map(m => `${m.key}:${Math.round(m.value)}`).join(' '), 'buy<', buyBelow, 'sell>', sellAbove, 'epsSep', JSON.stringify(epsSep));
  console.log('PE 27/28/sep/26', n1(fwd27), n1(fwdNow), n1(sepNow), n1(peFY26), 'trail', n2(trailEps), '| street median', medTp, withTp.length, 'atOurs', ST.map(s => `${s.broker.split(' ')[0]}:${atOurs(s)}`).join(' '), '| 52w', hi52, lo52, 'peak', peakPx, '12m', n1(chg12m), 'mcap', n0(mcap), 'epsCagr', n1(epsCagr));
}
