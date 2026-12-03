// Allied Blenders and Distillers (ABDL) initiation: shared context for Part A (ABDL.js, partA2) and Part B (research.js,
// part2-6). Loads the research JSONs, the built model and ABDL.mult.js, and computes once: the business-line build (checked
// against model revenue), the debt path and interest build (checked against assumptions.json), the other-income build from
// sourced parts, the alcobev and FMCG sector factors reproduced per peer over ABD's own window (from 1-Nov-2024), the
// valuation outputs, the equity-raise sensitivity, the street and the rating. As of 30-Sep-2026 (Q1FY27 basis).
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const { lineBuild, debtBuild } = require('./ABDL.val');
const PATCH = require('./ABDL.patch');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ABDL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AS0 = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ABDL.json'), 'utf8'));
const X = require('./ABDL.mult');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = X.FROM, FROM_TXT = '1-Nov-2024';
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
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const b = A.labels.length - 1, YRS = F.years, ix = fy => A.labels.indexOf(fy);
const price = M.price.last, SHARES = F.shares, mcap = price * SHARES;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), sq = q => SQ.find(r => r.q === q);
const FY26 = C.fy26, FY25 = C.fy25, Q1 = C.q1fy27, DB = C.debt, G = C.governance;

// 1) Business-line build = model revenue
const LINES = lineBuild(AS0, A.sales[b]);
LINES.forEach((r, i) => { if (Math.abs(r.rev - F.sales[i]) > 1.5) throw new Error(`ABDL lines ${r.y}: ${r.rev.toFixed(0)} vs model ${F.sales[i]}`); });
// 2) Debt path and interest build (engine net debt = Screener borrowings incl. leases - cash)
const DP = debtBuild(AS0, M), ND = DP.nd, GROSS = DP.gross;
YRS.forEach((y, i) => { if (Math.abs(DP.interest[i] - AS.interest[i]) > 1) throw new Error(`ABDL interest ${y}: build ${DP.interest[i].toFixed(1)} vs ${AS.interest[i]}; run node tools/authoring/ABDL.val.js`); });
const ebitdaCo = YRS.map((_, i) => F.ebitda[i] + F.otherIncome[i]); // company basis (incl. other income)
const ndToEbitda = [DB.ratios.netDebtToEbitdaMar26, ...YRS.map((_, i) => ND[i + 1] / ebitdaCo[i])];
const marginCo = YRS.map((_, i) => ebitdaCo[i] / (F.sales[i] + F.otherIncome[i]) * 100);
// 3) Other income built from sourced parts (no treasury income: net debt throughout)
const OIP = FY26.oiParts, oiRecurring26 = OIP.bankDeposits + OIP.depositsAdvances + OIP.taxRefundInterest + OIP.misc, oiOneOff26 = OIP.fxGain + OIP.provisionsWrittenBack + OIP.liabilitiesWrittenBack + OIP.assetSaleGain;
const OI_BUILD = { deposits: [3, 3, 3], misc: [12, 12, 13] };
YRS.forEach((y, i) => { if (OI_BUILD.deposits[i] + OI_BUILD.misc[i] !== AS.otherIncome[i] || Math.abs(F.otherIncome[i] - AS.otherIncome[i]) > 0.5) throw new Error(`ABDL OI parts ${y}`); });
const oiTtm = 4.76 + 1.2 + 12.94 + 4.64; // Screener 'other income normal', Sep-25..Jun-26 quarters
// 4) Valuation outputs
const PEM = AS.valuation.blend.methods.find(m => m.key === 'pe'), EVA = AS.valuation.blend.methods.find(m => m.key === 'ev');
const MULT = X.MULT.pe, EVM = X.MULT.ev;
for (const kk of ['base', 'bull', 'bear']) if (PEM.multiple[kk] !== MULT[kk] || EVA.multiple[kk] !== EVM[kk]) throw new Error('ABDL: multiples differ from ABDL.mult.js; run node tools/authoring/ABDL.val.js');
const sm = (kase, key) => (kase === 'base' ? V : SC[kase]).blend.methods.find(m => m.key === key);
const epsSep = { base: mv('pe').metric, bull: sm('bull', 'pe').metric, bear: sm('bear', 'pe').metric };
const ebitdaSep = { base: mv('ev').metric, bull: sm('bull', 'ev').metric, bear: sm('bear', 'ev').metric };
const r10 = v => Math.round(v / 10) * 10, val = m => r10(m * epsSep.base);
const dcfV = mv('dcf').value, evV = mv('ev').value;
const peAt = i => price / F.eps[i], peFY27 = peAt(0), peFY28 = peAt(1), peSep28 = price / epsSep.base;
const fwdNowVsMed = (peFY28 / X.HB.med - 1) * 100;
// Equity-raise sensitivity: Rs1,000 cr at Rs700 repays debt at the FY28E cost of debt (not in the base)
const RAISE = { amount: 1000, at: 700 }; RAISE.newShares = RAISE.amount / RAISE.at; RAISE.dilution = RAISE.newShares / SHARES * 100;
RAISE.eps = [1, 2].map(i => (F.pat[i] + RAISE.amount * AS0.debtBuild.costOfDebt[i] / 100 * (1 - AS.taxRate[i] / 100)) / (SHARES + RAISE.newShares));
RAISE.epsSep = (RAISE.eps[0] + RAISE.eps[1]) / 2; RAISE.value = r10(MULT.base * RAISE.epsSep);
// 5) Sector factors reproduced per peer over ABD's window (sector-factor.js method)
const ALCO = D.peers.alcobevSet, SET = D.peers.fmcgSet, ALL = [...ALCO, ...SET, 'ABDL'];
const PEERS = peersAsOf([...new Set([...ALL, ...D.peers.table])], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const rawOf = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const medW = (sym, key, sub, from) => medI((rawOf(sym).charts?.[key]?.[sub] || []).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const MEDW = Object.fromEntries(ALL.map(s => [s, medW(s, 'pe', 'Price to Earning', FROM)])), MEDWEV = Object.fromEntries(ALL.map(s => [s, medW(s, 'evEbitda', 'EV Multiple', FROM)]));
const rnd1 = v => Math.round(v * 10) / 10;
const derate = Object.fromEntries(ALL.map(s => [s, rnd1((P[s].pe / MEDW[s] - 1) * 100)])), derateEv = Object.fromEntries(ALL.map(s => [s, rnd1((P[s].evEbitda / MEDWEV[s] - 1) * 100)]));
const alcoCalc = medI(ALCO.map(s => derate[s])), alcoEv = medI(ALCO.map(s => derateEv[s])), fmcgCalc = medI(SET.map(s => derate[s])), fmcgEv = medI(SET.map(s => derateEv[s]));
const SET_FACTOR = D.peers.factor.pe, SET_FACTOR_EV = D.peers.factor.ev;
const FACTOR_DIFF = Math.abs(alcoCalc - SET_FACTOR) > 0.05 || Math.abs(alcoEv - SET_FACTOR_EV) > 0.05 || Math.abs(fmcgCalc - D.peers.factor.fmcgPe) > 0.05;
if (FACTOR_DIFF) console.warn(`WARNING: reproduced factor ${alcoCalc.toFixed(2)}% / EV ${alcoEv.toFixed(2)}% / FMCG ${fmcgCalc.toFixed(2)}% differs from sector-factor.js figures in deep.json`);
if (X.FACTOR.pe !== SET_FACTOR || X.FACTOR.ev !== SET_FACTOR_EV) throw new Error('ABDL: factor in ABDL.mult.js differs from deep.json');
const shortName = s => ({ ABDL: 'Allied Blenders', RADICO: 'Radico Khaitan', UNITDSPR: 'United Spirits', UBL: 'United Breweries', TI: 'Tilaknagar', HINDUNILVR: 'HUL', ITC: 'ITC', BRITANNIA: 'Britannia', DABUR: 'Dabur', MARICO: 'Marico', GODREJCP: 'Godrej Consumer', COLPAL: 'Colgate-Palmolive', TATACONSUM: 'Tata Consumer', EMAMILTD: 'Emami', PGHH: 'P&G Hygiene', GILLETTE: 'Gillette India', NESTLEIND: 'Nestle India' }[s] || s);
// 6) Street, rating
const rating = ratingFor(V.upside), buyBelow = r10(buyAt(V.tp)), sellAbove = r10(sellAt(V.tp));
const ST = D.street.brokers.filter(s => s.date <= ASOF), withTp = ST.filter(s => s.tp), medTp = medI(withTp.map(s => s.tp));
const br = n => ST.find(s => s.broker.startsWith(n)), isec = br('ICICI'), cho = br('Choice'), jef = br('Jefferies'), nom = br('Nomura'), baj = br('Bajaj'), jm = br('JM'), nuv = br('Nuvama');
const onEps = on => (/Sep-28/.test(on) ? epsSep.base : /FY28/.test(on) ? F.eps[1] : null);
const atOurs = s => { const x = parseFloat(s.multiple), e = onEps(s.on || ''); return s.method === 'P/E' && x && e ? r10(x * e) : null; };
const divYield = F.dps[0] / price * 100, epsCagrFwd = cagr(X.EPS26_BASE, F.eps[2], 3), epsCagrRep = cagr(A.eps[b], F.eps[2], 3);
const px = M.priceSeries || null, yearAgo = 553, chg12m = (price / yearAgo - 1) * 100; // weekly close of 3-Oct-2025 (Screener): the engine's one-year reference (+30.0% on the cover)
const SRC = 'Allied Blenders annual reports, earnings presentations and call transcripts; Screener.in; GAM Research';

module.exports = { fs, path, ROOT, RD, C, D, SG, M, X, F, V, A, AS, AS0, SC, ASOF, ASOF_TXT, FROM, FROM_TXT, n0, n1, n2, pc, pc1, pc2, cagr, rup, shortDate, medI, b, YRS, ix, price, SHARES, mcap, BM, mv, SA, SQ, sa, sq, FY26, FY25, Q1, DB, G, PATCH,
  LINES, DP, ND, GROSS, ebitdaCo, ndToEbitda, marginCo, OIP, oiRecurring26, oiOneOff26, OI_BUILD, oiTtm, PEM, EVA, MULT, EVM, epsSep, ebitdaSep, r10, val, dcfV, evV, peFY27, peFY28, peSep28, fwdNowVsMed, RAISE,
  ALCO, SET, ALL, PEERS, P, MEDW, MEDWEV, derate, derateEv, alcoCalc, alcoEv, fmcgCalc, fmcgEv, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, shortName,
  rating, ruleText, buyBelow, sellAbove, ST, withTp, medTp, br, isec, cho, jef, nom, baj, jm, nuv, atOurs, divYield, epsCagrFwd, epsCagrRep, chg12m, SRC };

if (require.main === module) {
  console.log('lines', LINES.map(r => `${r.y} P&A ${n1(r.paVol)}mn ${n0(r.paRev)} MP ${n1(r.mpVol)} ${n0(r.mpRev)} oth ${n0(r.other)} = ${n0(r.rev)} P&A vol share ${n1(r.paShareVol)}`).join(' | '));
  console.log('ND', ND.map(n0), 'gross', GROSS.map(n0), 'ND/EBITDA', ndToEbitda.map(x => x.toFixed(2)), 'margin co-basis', marginCo.map(n1), 'interest', DP.interest.map(n1));
  console.log('OI recurring26', n1(oiRecurring26), 'one-off', n1(oiOneOff26), 'ttm', n1(oiTtm), '| TP', V.tp, n1(V.upside), rating, 'bull', SC.bull.tp, 'bear', SC.bear.tp, 'ev', n0(evV), 'dcf', n0(dcfV), 'buy<', buyBelow, 'sell>', sellAbove, '| epsSep', JSON.stringify(epsSep));
  console.log('PE FY27/28/sep', n1(peFY27), n1(peFY28), n1(peSep28), 'vs med', n1(fwdNowVsMed), '| alco', alcoCalc.toFixed(2), alcoEv.toFixed(2), ALCO.map(s => `${s} ${P[s].pe}/${n1(MEDW[s])}=${derate[s]} ev ${derateEv[s]}`).join('; '), '| fmcg', fmcgCalc.toFixed(2), fmcgEv.toFixed(2), '| own', derate.ABDL, derateEv.ABDL, 'diff', FACTOR_DIFF);
  console.log('street median', medTp, withTp.length, 'atOurs', ST.map(s => `${s.broker}:${atOurs(s)}`).join(' '), '| raise', JSON.stringify(RAISE), '| cagr', n1(epsCagrFwd), n1(epsCagrRep), 'divYield', n1(divYield), '12m', n1(chg12m), 'mcap', n0(mcap));
}
