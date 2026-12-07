// DOMS Industries (DOMS) initiation: shared context for Part A (DOMS.js, partA2) and Part B (research.js, part2-6).
// Loads the research JSONs, the built model and DOMS.mult.js, and computes once: the segment build (checked against model
// revenue and EBITDA), the other-income build (checked against assumptions.json and the model), the valuation outputs, the
// sector factor per peer over DOMS's own window (checked against deep.json), the street and the rating. As of 30-Sep-2026.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const { segBuild, oiBuild, OI_PARTS } = require('./DOMS.val');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'DOMS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AS0 = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DOMS.json'), 'utf8'));
const RAW = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'DOMS', 'screener.json'), 'utf8'));
const X = require('./DOMS.mult');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = X.FROM, FROM_TXT = '1-Apr-2024';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const pc2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const rup = t => String(t ?? '').replace(/Rs ?(?=[0-9])/g, '₹');
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const medI = X.medI, b = A.labels.length - 1, YRS = F.years, ix = fy => A.labels.indexOf(fy);
const price = M.price.last, SHARES = F.shares, SH_ASOF = C.shares.asOfCr, mcap = price * SH_ASOF;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), sq = q => SQ.find(r => r.q === q);
const FY26 = C.fy26, FY25 = C.fy25, Q1 = C.q1fy27, Q4 = C.q4fy26, G = C.governance, GU = C.guidance, CAP = C.capacity, DI = C.distribution, FI = C.fila, RY = C.reynolds;
if (price !== 2107 || M.price.lastDate !== ASOF) throw new Error(`DOMS: price ${price} on ${M.price.lastDate}, expected the Rs2,107 NSE close on ${ASOF}`);

// 1) Segment build = model revenue and EBITDA
const SB = segBuild(AS0, A.sales[b]);
SB.forEach((r, i) => { if (Math.abs(r.rev - F.sales[i]) > 1.5 || Math.abs(r.ebitda - F.ebitda[i]) > 1.5) throw new Error(`DOMS segments ${r.y}: ${r.rev.toFixed(0)}/${r.ebitda.toFixed(0)} vs model ${F.sales[i]}/${F.ebitda[i]}; run node tools/authoring/DOMS.val.js`); });
// 2) Other income = engine yield on positive opening net treasury + sourced parts (assumptions.otherIncome) = model
const OI = oiBuild(AS0, M);
YRS.forEach((y, i) => { if (Math.abs(OI[i].extra - AS.otherIncome[i]) > 0.06 || Math.abs(OI[i].total - F.otherIncome[i]) > 0.5) throw new Error(`DOMS OI ${y}: parts ${OI[i].total.toFixed(1)} vs model ${F.otherIncome[i]}; run DOMS.val.js`); });
const netDebt26 = A.borrowings[b] - (A.cash[b] || 0) - (A.investments[b] || 0);
const oiTtm = 6.43 + 3.52 + 4.15 + 3.99; // Screener 'other income normal', Sep-25..Jun-26 quarters
// 3) Valuation outputs
const PEM = AS.valuation.blend.methods.find(m => m.key === 'pe'), EVA = AS.valuation.blend.methods.find(m => m.key === 'ev');
const MULT = X.MULT.pe, EVM = X.MULT.ev;
for (const kk of ['base', 'bull', 'bear']) if (PEM.multiple[kk] !== MULT[kk] || EVA.multiple[kk] !== EVM[kk]) throw new Error('DOMS: multiples differ from DOMS.mult.js; run node tools/authoring/DOMS.val.js');
const sm = (kase, key) => (kase === 'base' ? V : SC[kase]).blend.methods.find(m => m.key === key);
const epsSep = { base: mv('pe').metric, bull: sm('bull', 'pe').metric, bear: sm('bear', 'pe').metric };
const ebitdaSep = { base: mv('ev').metric, bull: sm('bull', 'ev').metric, bear: sm('bear', 'ev').metric };
const r10 = v => Math.round(v / 10) * 10, val = m => r10(m * epsSep.base);
const dcfV = mv('dcf').value, evV = mv('ev').value;
const peAt = i => price / F.eps[i], peFY27 = peAt(0), peFY28 = peAt(1), peSep28 = price / epsSep.base, peFY26 = price / A.eps[b];
const epsJun28 = 0.75 * F.eps[1] + 0.25 * F.eps[2];
// 4) Sector factor per peer over DOMS's window, checked against deep.json
const FA = D.peers.factor, SET = D.peers.fmcgSet;
const FACTOR_DIFF = ['pe', 'ev', 'statPe', 'statEv'].some(k => Math.abs(X.FACTOR[k] - FA[k]) > 0.05);
if (FACTOR_DIFF) console.warn(`WARNING: reproduced factors ${JSON.stringify(X.FACTOR)} differ from deep.json`);
const ROWP = Object.fromEntries(X.ROWS.pe.map(r => [r.s, r])), ROWE = Object.fromEntries(X.ROWS.ev.map(r => [r.s, r]));
const PEERS = peersAsOf(D.peers.table, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const shortName = s => ({ DOMS: 'DOMS', HINDUNILVR: 'HUL', ITC: 'ITC', BRITANNIA: 'Britannia', DABUR: 'Dabur', MARICO: 'Marico', GODREJCP: 'Godrej Consumer', COLPAL: 'Colgate-Palmolive', TATACONSUM: 'Tata Consumer', EMAMILTD: 'Emami', PGHH: 'P&G Hygiene', GILLETTE: 'Gillette India', FLAIR: 'Flair Writing', LINC: 'Linc', KOKUYOCMLN: 'Kokuyo Camlin', NAVNETEDUL: 'Navneet Education', PIDILITIND: 'Pidilite' }[s] || s);
// 5) Street, rating
const rating = ratingFor(V.upside), buyBelow = r10(buyAt(V.tp)), sellAbove = r10(sellAt(V.tp));
const ST = D.street.brokers.filter(s => s.date <= ASOF), withTp = ST.filter(s => s.tp), medTp = medI(withTp.map(s => s.tp));
const postQ1 = ST.filter(s => s.date >= '2026-08-04'), medPost = medI(postQ1.map(s => s.tp));
const br = nm => ST.find(s => s.broker.startsWith(nm)), pl = br('PL'), axis = br('Axis'), isec = br('ICICI'), nb = br('Nirmal'), jm = br('JM'), ant = br('Antique');
const onEps = on => (/Sep-28/.test(on) ? epsSep.base : /Jun-28/.test(on) ? epsJun28 : /FY28/.test(on) ? F.eps[1] : null);
const atOurs = s => { const x = parseFloat(s.multiple), e = onEps(s.on || ''); return s.method === 'P/E' && x && e ? r10(x * e) : null; };
const divYield = F.dps[0] / price * 100, epsCagr = cagr(A.eps[b], F.eps[2], 3), revCagr = cagr(A.sales[b], F.sales[2], 3);
const yearAgoPt = RAW.charts.price.Price.find(([d]) => d >= '2025-09-30'), yearAgo = yearAgoPt[1], chg12m = (price / yearAgo - 1) * 100;
const SRC = 'DOMS Industries annual reports, investor presentations and call transcripts; Screener.in; GAM Research';

module.exports = { fs, path, ROOT, RD, C, D, SG, AS0, M, X, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FROM_TXT, n0, n1, n2, pc, pc1, pc2, cagr, rup, shortDate, medI, b, YRS, ix, price, SHARES, SH_ASOF, mcap, BM, mv,
  SA, SQ, sa, sq, FY26, FY25, Q1, Q4, G, GU, CAP, DI, FI, RY, SB, OI, OI_PARTS, netDebt26, oiTtm, PEM, EVA, MULT, EVM, epsSep, ebitdaSep, r10, val, dcfV, evV, peFY26, peFY27, peFY28, peSep28, epsJun28,
  FA, SET, FACTOR_DIFF, ROWP, ROWE, PEERS, P, shortName, rating, ruleText, buyBelow, sellAbove, ST, withTp, medTp, postQ1, medPost, br, pl, axis, isec, nb, jm, ant, onEps, atOurs, divYield, epsCagr, revCagr, yearAgo, chg12m, SRC };

if (require.main === module) {
  console.log('segments', SB.map(r => `${r.y} st ${n0(r.st)} hy ${n0(r.hy)} = ${n0(r.rev)} (${n1(r.growth)}%) EBITDA ${n0(r.ebitda)} ${n1(r.margin)}%`).join(' | '));
  console.log('OI', OI.map(o => `open ${n0(o.open)} engine ${n1(o.engine)} cash ${n1(o.cash)} fx ${o.fx} = ${n1(o.total)}`).join(' | '), '| netDebt26', n1(netDebt26), 'ttm', n1(oiTtm));
  console.log('TP', V.tp, n1(V.upside), rating, 'bull', SC.bull.tp, 'bear', SC.bear.tp, 'ev', n0(evV), 'dcf', n0(dcfV), 'buy<', buyBelow, 'sell>', sellAbove, '| epsSep', JSON.stringify(epsSep), 'Jun28', n2(epsJun28));
  console.log('PE FY26/27/28/sep', n1(peFY26), n1(peFY27), n1(peFY28), n1(peSep28), '| factor', X.FACTOR.pe, X.FACTOR.ev, 'diff', FACTOR_DIFF, '| street median', medTp, withTp.length, 'postQ1', medPost, 'atOurs', ST.map(s => `${s.broker.split(' ')[0]}:${atOurs(s)}`).join(' '), '| 12m', n1(chg12m), yearAgoPt[0], 'mcap', n0(mcap), 'divY', n2(divYield), 'cagr', n1(epsCagr), n1(revCagr));
}
