// Radico Khaitan (RADICO) initiation: shared context for Part A (RADICO.js, partA2) and Part B (research.js, part2-6). Loads the
// research JSONs, the built model and RADICO.mult.js, and computes once: the business-line and margin build (checked against
// the model), the other-income build (treasury yield on opening net cash + sourced items, checked against the engine), the
// FMCG sector factor reproduced per peer at the 30-Sep close (PLAYBOOK §7c, 1-Dec-2026: -28.3% P/E / -27.9% EV/EBITDA for
// names outside the set), the street and the rating. As of 30-Sep-2026 (Q1FY27 basis). Screener series are cut at the as-of date.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const { lineBuild } = require('./RADICO.val');
const PATCH = require('./RADICO.patch');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RADICO', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AS0 = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RADICO.json'), 'utf8'));
const X = require('./RADICO.mult');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const pc2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const b = A.labels.length - 1, YRS = F.years, ix = fy => A.labels.indexOf(fy);
const price = M.price.last, SHARES = F.shares, mcap = price * SHARES;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), sq = q => SQ.find(r => r.q === q);
const FY26 = C.fy26, FY25 = C.fy25, Q1 = C.q1fy27, Q1S = Q1.standalone, Q1C = Q1.consolidated;

// 1) Business-line and margin build = model revenue and EBITDA margin
const LINES = lineBuild(AS0, A.sales[b]);
LINES.forEach((r, i) => {
  if (Math.abs(r.rev - F.sales[i]) > 1.5) throw new Error(`RADICO lines ${r.y}: ${r.rev.toFixed(0)} vs model ${F.sales[i]}`);
  if (Math.abs(r.margin - F.ebitdaMargin[i]) > 0.02) throw new Error(`RADICO margin ${r.y}: ${r.margin.toFixed(2)} vs model ${F.ebitdaMargin[i]}`);
});
// 2) Other income = treasury yield x opening net cash (after leases and acceptances) + sourced items
const netCash26 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - A.borrowings[b];
const D26 = C.debt.mar26, coNet26 = D26.cash - D26.termLoans - D26.workingCapital - D26.leases - D26.acceptances;
if (Math.abs(netCash26 - coNet26) > 3) throw new Error(`RADICO opening net cash ${n0(netCash26)} != company build ${n0(coNet26)}`);
const openCash = YRS.map((_, i) => (i ? F.treasury[i - 1] : netCash26));
const oiTreas = YRS.map((_, i) => AS.treasuryYield[i] / 100 * Math.max(openCash[i], 0));
YRS.forEach((y, i) => { if (Math.abs(oiTreas[i] + AS.otherIncome[i] - F.otherIncome[i]) > 1) throw new Error(`RADICO other-income build ${y}`); });
const OIP = FY26.oiParts, oiRecurring26 = OIP.icdInterest + OIP.bankInterest + OIP.otherFinancialAssets + OIP.misc;
const OI_BUILD = { jv: [18, 18, 20], grant: [4, 4, 4], misc: [4, 4, 4] };
YRS.forEach((y, i) => { if (OI_BUILD.jv[i] + OI_BUILD.grant[i] + OI_BUILD.misc[i] !== AS.otherIncome[i]) throw new Error(`RADICO OI parts ${y}`); });
const oiCore26 = FY26.otherIncomeConsol + FY26.jvShare, oiTtm = 3 + (-7 + 9.56) + 10 + 9; // Screener quarters Sep-25..Jun-26 before exceptional items
// 3) Valuation outputs
const PEM = AS.valuation.blend.methods.find(m => m.key === 'pe'), EVA = AS.valuation.blend.methods.find(m => m.key === 'ev');
const MULT = X.MULT.pe, EVM = X.MULT.ev;
for (const k of ['base', 'bull', 'bear']) if (PEM.multiple[k] !== MULT[k] || EVA.multiple[k] !== EVM[k]) throw new Error('RADICO: multiples differ from RADICO.mult.js; run node tools/authoring/RADICO.val.js');
const sm = (kase, key) => (kase === 'base' ? V : SC[kase]).blend.methods.find(m => m.key === key);
const epsSep = { base: mv('pe').metric, bull: sm('bull', 'pe').metric, bear: sm('bear', 'pe').metric };
const ebitdaSep = { base: mv('ev').metric, bull: sm('bull', 'ev').metric, bear: sm('bear', 'ev').metric };
const r10 = v => Math.round(v / 10) * 10, val = m => r10(m * epsSep.base);
const dcfV = mv('dcf').value, evV = mv('ev').value;
const peAt = i => price / F.eps[i], peFY27 = peAt(0), peFY28 = peAt(1), peSep28 = price / epsSep.base;
const fwdNowVsMed = (peFY28 / X.HB.med - 1) * 100;
// 4) Sector factor reproduced per peer (sector-factor.js method)
const SET = D.peers.fmcgSet, ALCO = D.peers.alcobevSet, ALL = [...SET, ...ALCO, 'RADICO'];
const PEERS = peersAsOf([...new Set([...ALL, ...D.peers.table])], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const rawOf = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const med5 = (sym, key, sub) => medI((rawOf(sym).charts?.[key]?.[sub] || []).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]));
const MED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'pe', 'Price to Earning')])), MED5EV = Object.fromEntries(ALL.map(s => [s, med5(s, 'evEbitda', 'EV Multiple')]));
const rnd1 = v => Math.round(v * 10) / 10;
const derate = Object.fromEntries(ALL.map(s => [s, rnd1((P[s].pe / MED5[s] - 1) * 100)])), derateEv = Object.fromEntries(ALL.map(s => [s, rnd1((P[s].evEbitda / MED5EV[s] - 1) * 100)]));
const sectorCalc = medI(SET.map(s => derate[s])), sectorEv = medI(SET.map(s => derateEv[s])), alcoCalc = medI(ALCO.map(s => derate[s])), alcoEv = medI(ALCO.map(s => derateEv[s]));
const SET_FACTOR = D.peers.factor.pe, SET_FACTOR_EV = D.peers.factor.ev;
const FACTOR_DIFF = Math.abs(sectorCalc - SET_FACTOR) > 0.05 || Math.abs(sectorEv - SET_FACTOR_EV) > 0.05 || Math.abs(alcoCalc - D.peers.factor.alcoPe) > 0.05;
if (FACTOR_DIFF) console.warn(`WARNING: reproduced factor ${sectorCalc.toFixed(2)}% / EV ${sectorEv.toFixed(2)}% / alcobev ${alcoCalc.toFixed(2)}% differs from the settled figures`);
const shortName = s => ({ RADICO: 'Radico Khaitan', UNITDSPR: 'United Spirits', UBL: 'United Breweries', ABDL: 'Allied Blenders', TI: 'Tilaknagar', HINDUNILVR: 'HUL', ITC: 'ITC', BRITANNIA: 'Britannia', DABUR: 'Dabur', MARICO: 'Marico', GODREJCP: 'Godrej Consumer', COLPAL: 'Colgate-Palmolive', TATACONSUM: 'Tata Consumer', EMAMILTD: 'Emami', PGHH: 'P&G Hygiene', GILLETTE: 'Gillette India', NESTLEIND: 'Nestle India', VBL: 'Varun Beverages' }[s] || s);
// 5) Street, rating
const rating = ratingFor(V.upside), buyBelow = r10(buyAt(V.tp)), sellAbove = r10(sellAt(V.tp));
const ST = D.street.brokers.filter(s => s.date <= ASOF), withTp = ST.filter(s => s.tp), medTp = medI(withTp.map(s => s.tp));
const br = n => ST.find(s => s.broker.startsWith(n)), mosl = br('Motilal'), isec = br('ICICI'), jef = br('Jefferies'), ant = br('Antique'), cho = br('Choice');
const jun28 = F.eps[1] * 0.75 + F.eps[2] * 0.25, onEps = on => (/Sep-28/.test(on) ? epsSep.base : /Jun-28/.test(on) ? jun28 : /FY28/.test(on) ? F.eps[1] : null);
const atOurs = s => { const x = parseFloat(s.multiple), e = onEps(s.on || ''); return s.method === 'P/E' && x && e ? r10(x * e) : null; };
const divYield = F.dps[0] / price * 100, fcfYield = F.fcf[1] / mcap * 100;
const epsCagrHist = cagr(A.eps[ix('FY23')], A.eps[b], 3), epsCagrFwd = cagr(A.eps[b], F.eps[2], 3);
const luxury26 = 475, paShare = i => LINES[i].paRev / LINES[i].rev * 100;
const SRC = 'Radico Khaitan annual reports, earnings presentations and call transcripts; Screener.in; GAM Research';

module.exports = { fs, path, ROOT, RD, C, D, SG, M, X, F, V, A, AS, AS0, SC, ASOF, ASOF_TXT, n0, n1, pc, pc1, pc2, cagr, shortDate, medI, b, YRS, ix, price, SHARES, mcap, BM, mv, SA, SQ, sa, sq, FY26, FY25, Q1, Q1S, Q1C, PATCH,
  LINES, paShare, netCash26, coNet26, openCash, oiTreas, OIP, oiRecurring26, OI_BUILD, oiCore26, oiTtm, PEM, EVA, MULT, EVM, epsSep, ebitdaSep, r10, val, dcfV, evV, peFY27, peFY28, peSep28, fwdNowVsMed,
  SET, ALCO, ALL, PEERS, P, MED5, MED5EV, derate, derateEv, sectorCalc, sectorEv, alcoCalc, alcoEv, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, shortName,
  rating, ruleText, buyBelow, sellAbove, ST, withTp, medTp, br, mosl, isec, jef, ant, cho, jun28, atOurs, divYield, fcfYield, epsCagrHist, epsCagrFwd, luxury26, SRC };

if (require.main === module) {
  console.log('lines', LINES.map(r => `${r.y} P&A ${n1(r.paVol)}mn ${n0(r.paRev)} reg ${n1(r.regVol)} ${n0(r.regRev)} oth ${n0(r.other)} non ${n0(r.non)} = ${n0(r.rev)} m ${n1(r.margin)}`).join(' | '));
  console.log('net cash 26', n0(netCash26), 'co', n0(coNet26), 'OI treas', oiTreas.map(n0), 'total', F.otherIncome, 'oiCore26', n1(oiCore26), 'ttm', n1(oiTtm));
  console.log('TP', V.tp, n1(V.upside), rating, 'bull', SC.bull.tp, 'bear', SC.bear.tp, 'ev', n0(evV), 'dcf', n0(dcfV), 'buy<', buyBelow, 'sell>', sellAbove, '| epsSep', JSON.stringify(epsSep));
  console.log('PE FY27/28/sep', n1(peFY27), n1(peFY28), n1(peSep28), 'vs med', n1(fwdNowVsMed), 'factor calc', sectorCalc.toFixed(2), sectorEv.toFixed(2), 'alco', alcoCalc.toFixed(2), alcoEv.toFixed(2), 'own', derate.RADICO, derateEv.RADICO, 'diff', FACTOR_DIFF);
  console.log('street median', medTp, withTp.length, 'atOurs', ST.map(s => `${s.broker}:${atOurs(s)}`).join(' '), 'jun28', n1(jun28), 'cagr', n1(epsCagrHist), n1(epsCagrFwd));
}
