// Honasa Consumer (HONASA) initiation: shared context for Part A (HONASA.js, partA2) and Part B (research.js, part2-6).
// Loads the research JSONs, the built model and HONASA.mult.js, and computes once: the brand-group build (checked against
// model revenue), the other-income build (checked against assumptions.json and the model), the valuation outputs, the
// FMCG factor per peer over Honasa's own window (checked against deep.json), the street and the rating. As of 30-Sep-2026.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const { brandBuild, oiBuild, LEASES, MISC } = require('./HONASA.val');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HONASA', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AS0 = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HONASA.json'), 'utf8'));
const X = require('./HONASA.mult');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = X.FROM, FROM_TXT = '1-Apr-2024', BREAK_TXT = '22-Nov-2024';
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
const FY26 = C.fy26, FY25 = C.fy25, Q1 = C.q1fy27, G = C.governance, T = C.treasury, OIN = C.otherIncomeNote;
if (price !== 431.35 || M.price.lastDate !== ASOF) throw new Error(`HONASA: price ${price} on ${M.price.lastDate}, expected the Rs431.35 NSE close on ${ASOF}`);

// 1) Brand-group build = model revenue
const BR = brandBuild(AS0, A.sales[b]);
BR.forEach((r, i) => { if (Math.abs(r.rev - F.sales[i]) > 1.5) throw new Error(`HONASA brands ${r.y}: ${r.rev.toFixed(0)} vs model ${F.sales[i]}; run node tools/authoring/HONASA.val.js`); });
// 2) Other income = engine yield on opening net treasury + sourced parts (assumptions.otherIncome) = model
const OI = oiBuild(AS0, M);
YRS.forEach((y, i) => { const extra = OI[i].lease + OI[i].accrual + OI[i].misc; if (Math.abs(extra - AS.otherIncome[i]) > 0.15 || Math.abs(OI[i].total - F.otherIncome[i]) > 1) throw new Error(`HONASA OI ${y}: parts ${OI[i].total.toFixed(1)} (extra ${extra.toFixed(1)} vs ${AS.otherIncome[i]}) vs model ${F.otherIncome[i]}; run HONASA.val.js`); });
const netCash26 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - A.borrowings[b];
const oi26 = OIN.fy26, treasuryInc26 = oi26.investments + oi26.deposits + oi26.fvGain + oi26.saleGain, yield26 = treasuryInc26 / ((T.mar25.gross + T.mar26.gross) / 2) * 100;
const oiTtm = 20.14 + 20.68 + 18.88 + 22.57; // Screener 'other income normal', Sep-25..Jun-26 quarters
// 3) Valuation outputs
const PEM = AS.valuation.blend.methods.find(m => m.key === 'pe'), EVA = AS.valuation.blend.methods.find(m => m.key === 'ev');
const MULT = X.MULT.pe, EVM = X.MULT.ev;
for (const kk of ['base', 'bull', 'bear']) if (PEM.multiple[kk] !== MULT[kk] || EVA.multiple[kk] !== EVM[kk]) throw new Error('HONASA: multiples differ from HONASA.mult.js; run node tools/authoring/HONASA.val.js');
const sm = (kase, key) => (kase === 'base' ? V : SC[kase]).blend.methods.find(m => m.key === key);
const epsSep = { base: mv('pe').metric, bull: sm('bull', 'pe').metric, bear: sm('bear', 'pe').metric };
const ebitdaSep = { base: mv('ev').metric, bull: sm('bull', 'ev').metric, bear: sm('bear', 'ev').metric };
const r10 = v => Math.round(v / 10) * 10, val = m => r10(m * epsSep.base);
const dcfV = mv('dcf').value, evV = mv('ev').value;
const peAt = i => price / F.eps[i], peFY27 = peAt(0), peFY28 = peAt(1), peSep28 = price / epsSep.base, peFY26 = price / A.eps[b];
const fwdNowVsMed = (peFY28 / X.HB.med - 1) * 100;
const epsJun28 = 0.75 * F.eps[1] + 0.25 * F.eps[2];
const esopSep = epsSep.base + X.ESOP_AT.fwd / SHARES, valEsop = r10(X.SENS.esopMult * esopSep);
// 4) Sector factor per peer over Honasa's window (sector-factor.js method), checked against deep.json
const FA = D.peers.factor, SET = D.peers.fmcgSet;
const FACTOR_DIFF = Math.abs(X.FACTOR.pe - FA.pe) > 0.05 || Math.abs(X.FACTOR.ev - FA.ev) > 0.05 || Math.abs(X.FACTOR.brkPe - FA.brkPe) > 0.05;
if (FACTOR_DIFF) console.warn(`WARNING: reproduced factor ${X.FACTOR.pe} / EV ${X.FACTOR.ev} / post-break ${X.FACTOR.brkPe} differs from deep.json`);
const ROWP = Object.fromEntries(X.ROWS.pe.map(r => [r.s, r])), ROWE = Object.fromEntries(X.ROWS.ev.map(r => [r.s, r]));
const PEERS = peersAsOf(D.peers.table, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const shortName = s => ({ HONASA: 'Honasa', HINDUNILVR: 'HUL', ITC: 'ITC', BRITANNIA: 'Britannia', DABUR: 'Dabur', MARICO: 'Marico', GODREJCP: 'Godrej Consumer', COLPAL: 'Colgate-Palmolive', TATACONSUM: 'Tata Consumer', EMAMILTD: 'Emami', PGHH: 'P&G Hygiene', GILLETTE: 'Gillette India', NYKAA: 'Nykaa (FSN)' }[s] || s);
// 5) Street, rating
const rating = ratingFor(V.upside), buyBelow = r10(buyAt(V.tp)), sellAbove = r10(sellAt(V.tp));
const ST = D.street.brokers.filter(s => s.date <= ASOF), withTp = ST.filter(s => s.tp), medTp = medI(withTp.map(s => s.tp));
const br = nm => ST.find(s => s.broker.startsWith(nm)), kot = br('Kotak'), hdfc = br('HDFC'), emk = br('Emkay'), jm = br('JM'), isec = br('ICICI'), clsa = br('CLSA'), jef = br('Jefferies'), jpm = br('JPMorgan'), ant = br('Antique'), gs = br('Goldman'), sbi = br('SBI');
const onEps = on => (/Sep-28/.test(on) ? epsSep.base : /Jun-28/.test(on) ? epsJun28 : /FY28/.test(on) ? F.eps[1] : null);
const atOurs = s => { const x = parseFloat(s.multiple), e = onEps(s.on || ''); return s.method === 'P/E' && x && e ? r10(x * e) : null; };
const CONS = D.street.consensus;
const divYield = F.dps[0] / price * 100, epsCagr = cagr(A.eps[b], F.eps[2], 3), revCagr = cagr(A.sales[b], F.sales[2], 3);
const yearAgo = 292, chg12m = (price / yearAgo - 1) * 100; // weekly close of 3-Oct-2025 (Screener)
const SRC = 'Honasa Consumer annual reports, investor presentations and call transcripts; Screener.in; GAM Research';

module.exports = { fs, path, ROOT, RD, C, D, SG, AS0, M, X, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FROM_TXT, BREAK_TXT, n0, n1, n2, pc, pc1, pc2, cagr, rup, shortDate, medI, b, YRS, ix, price, SHARES, SH_ASOF, mcap, BM, mv,
  SA, SQ, sa, sq, FY26, FY25, Q1, G, T, OIN, BR, OI, LEASES, MISC, netCash26, oi26, treasuryInc26, yield26, oiTtm, PEM, EVA, MULT, EVM, epsSep, ebitdaSep, r10, val, dcfV, evV, peFY26, peFY27, peFY28, peSep28, fwdNowVsMed, epsJun28, esopSep, valEsop,
  FA, SET, FACTOR_DIFF, ROWP, ROWE, PEERS, P, shortName, rating, ruleText, buyBelow, sellAbove, ST, withTp, medTp, br, kot, hdfc, emk, jm, isec, clsa, jef, jpm, ant, gs, sbi, onEps, atOurs, CONS, divYield, epsCagr, revCagr, chg12m, SRC };

if (require.main === module) {
  console.log('brands', BR.map(r => `${r.y} ME ${n0(r.me)} YB ${n0(r.yb)} = ${n0(r.rev)} (${n1(r.growth)}%) ME share ${n1(r.meShare)}%`).join(' | '));
  console.log('OI', OI.map(o => `open ${n0(o.open)} engine ${n1(o.engine)} lease ${n1(o.lease)} accrual ${n1(o.accrual)} misc ${o.misc} = ${n1(o.total)}`).join(' | '), '| netCash26', n1(netCash26), 'yield26', n2(yield26), 'ttm', n1(oiTtm));
  console.log('TP', V.tp, n1(V.upside), rating, 'bull', SC.bull.tp, 'bear', SC.bear.tp, 'ev', n0(evV), 'dcf', n0(dcfV), 'buy<', buyBelow, 'sell>', sellAbove, '| epsSep', JSON.stringify(epsSep), 'Jun28', n2(epsJun28), '| esop', n2(esopSep), valEsop);
  console.log('PE FY26/27/28/sep', n1(peFY26), n1(peFY27), n1(peFY28), n1(peSep28), 'vs med', n1(fwdNowVsMed), '| factor', X.FACTOR.pe, X.FACTOR.ev, 'diff', FACTOR_DIFF, '| street median', medTp, withTp.length, 'atOurs', ST.map(s => `${s.broker.split(' ')[0]}:${atOurs(s)}`).join(' '), '| 12m', n1(chg12m), 'mcap', n0(mcap), 'divY', n2(divYield), 'cagr', n1(epsCagr), n1(revCagr));
}
