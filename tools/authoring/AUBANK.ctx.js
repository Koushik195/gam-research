// AU Small Finance Bank initiation: shared context for the Part B files (research.js, part2-6).
// Loads the research JSONs and the built model, and computes once: the P/B multiple derivation (AUBANK.mult.js, which
// reads the bank set in FEDERALBNK.bankset.js), the reported cost-to-income (the engine's excludes other income),
// peer P/B/ROE at the 30-Sep close, rating and street statistics. Written as of 30-Sep-2026 (Q1FY27 basis).
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const MULT = require('./AUBANK.mult');
const BS = require('./FEDERALBNK.bankset');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AUBANK', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AUBANK.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'AU SFB presentations and calls (Q4FY21-Q1FY27), Screener.in (standalone), GAM Research';
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, G = C.guidance, AK = C.annualKpis, QK = C.quarterlyKpis;
const ak = fy => AK.find(r => r.fy === fy) || {};

// Price and model outputs
const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b];
const epsCagrFwd = (Math.pow(F.eps[2] / eps26, 1 / 3) - 1) * 100;
const advCagr = (Math.pow(fin.aum[fi('FY26')] / fin.aum[fi('FY21')], 1 / 5) - 1) * 100;

// Reported cost-to-income (opex ÷ (NII + other income)); the engine's costToIncome leaves other income out.
const cti = i => fin.opex[i] / (fin.nii[i] + fin.otherIncome[i]) * 100;
const ctiF = [0, 1, 2].map(i => F.opex[i] / (F.nii[i] + F.otherIncome[i]) * 100);
// Interest-earning-asset view: other income as % of total income, NII ÷ average total assets (company-style)
const niiAssets = i => fin.nii[i] / ((fin.totalAssets[i] + fin.totalAssets[i - 1]) / 2) * 100;

// Multiple derivation (AUBANK.mult.js): house forward P/B median × bank-set move
const MX = MULT.compute(M);
if (Math.abs(MX.derived - pbMult) > 0.01) console.warn(`AUBANK: derived P/B ${MX.derived}x differs from assumptions ${pbMult}x`);
if (Math.abs(MX.peDerived - peMult) > 0.01) console.warn(`AUBANK: derived P/E ${MX.peDerived}x differs from assumptions ${peMult}x`);
const fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], trailPb = price / bvps26;
const postMult = MX.sens[3].mult, postTp = Math.round(postMult * bvSep28 / 10) * 10, postUp = (postTp / price - 1) * 100;
const noFactorTp = Math.round(MX.house * bvSep28 / 10) * 10;
const fwdChart = MX.exact.filter(([d]) => d >= '2019-04-01').map(([d, v]) => [d, Math.round(v * 100) / 100]);

// Peers at the 30-Sep close (bank set rows), FY26 ROE / ROA from each bank's Screener file. Market value = live share
// count × 30-Sep close (AU: 74.96 cr shares at the as-of date, see AUBANK.patch.js).
const shortName = s => ({ FEDERALBNK: 'Federal Bank', AUBANK: 'AU SFB', IDFCFIRSTB: 'IDFC First', RBLBANK: 'RBL Bank', BANDHANBNK: 'Bandhan Bank', CUB: 'City Union', KARURVYSYA: 'Karur Vysya', INDUSINDBK: 'IndusInd', YESBANK: 'Yes Bank', HDFCBANK: 'HDFC Bank', ICICIBANK: 'ICICI Bank', AXISBANK: 'Axis Bank', KOTAKBANK: 'Kotak Bank' }[s] || s);
function peer(sym) {
  const r = BS.bank(sym), S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], i = pl.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = jj => bs.rows['Equity Capital'][jj] + bs.rows['Reserves'][jj], ta = jj => bs.rows['Total Assets'][jj], pat = pl.rows['Net Profit'][i];
  const mcapCr = sym === 'AUBANK' ? Math.round(74.96 * r.close) : Math.round(+String(S.topRatios['Market Cap']).replace(/[^0-9.]/g, '') / +String(S.topRatios['Current Price']).replace(/[^0-9.]/g, '') * r.close);
  return { symbol: sym, name: shortName(sym), pb: r.pbNow, med: r.medTrail, move: r.moveTrail, roe: pat / ((nw(j) + nw(j0)) / 2) * 100, roa: pat / ((ta(j) + ta(j0)) / 2) * 100, mcapCr, excluded: BS.EXCLUDED[sym] || null };
}
const PEER_SYMS = ['AUBANK', 'FEDERALBNK', 'CUB', 'KARURVYSYA', 'IDFCFIRSTB', 'RBLBANK', 'BANDHANBNK', 'INDUSINDBK', 'YESBANK', 'HDFCBANK', 'ICICIBANK', 'AXISBANK', 'KOTAKBANK'];
const PEERS = PEER_SYMS.map(peer), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;

// Street as it stood on 30-Sep-2026
const alias = D.street.srcAlias;
const ST = D.street.brokers.map(s => ({ ...s, src: alias[s.src] || s.src })), CONS = D.street.consensus, SE = D.street.estimates;
const tps = ST.map(s => s.tp).sort((x, y) => x - y), tpHi = tps.at(-1), tpLo = tps[0];
const tpMed = tps.length % 2 ? tps[(tps.length - 1) / 2] : (tps[tps.length / 2 - 1] + tps[tps.length / 2]) / 2;
const tpMean = tps.reduce((s, v) => s + v, 0) / tps.length;
if (tpMed !== CONS.medianTp) console.warn(`AUBANK: street median ${tpMed} differs from deep.json ${CONS.medianTp}`);
const onSep28 = x => x * F.bvps[1] / bvSep28; // a multiple of FY28E (Mar-28E) book restated on Sep-28E book
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100; // 10bp of credit cost, % of FY28E PAT

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, SRC, shortDate, b, Q1, G, AK, QK, ak,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, epsCagrFwd, advCagr, cti, ctiF, niiAssets,
  MX, fwdPbNow, fwdPeNow, trailPb, postMult, postTp, postUp, noFactorTp, fwdChart, shortName, PEERS, P,
  rating, buyBelow, sellAbove, ST, CONS, SE, tpHi, tpLo, tpMed, tpMean, onSep28, cc10 };
