// Sammaan Capital initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs, the
// built model and the multiple derivation (SAMMAANCAP.mult.js), and computes peers, recoveries arithmetic, the warrant
// effect, the street inputs and the rating once. Written as of 30-Sep-2026 (Q1FY27 basis).
// PEER SET: housing-finance set as in LICHSGFIN.mult.js / CANFINHOME.mult.js (LICHSGFIN, PNBHOUSING, CANFINHOME, AAVAS,
// HOMEFIRST, APTUS; AADHARHFC and BAJAJHFL recently listed). Both of those files exclude Sammaan from their set as
// distorted (FY25-FY26 losses). For Sammaan itself all six count; the Team A lender set is a sensitivity row.
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { lenderHistory, baseOf, projectLender } = require('../../src/forecast-lender');
const MU = require('./SAMMAANCAP.mult');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SAMMAANCAP', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SAMMAANCAP.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'Sammaan Capital earnings updates and calls (Q4FY25-Q1FY27), Annual Reports FY24-FY26, Screener.in (consolidated), GAM Research';
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, F26 = C.fy26, PJ = C.projections, QK = C.quarterlyKpis, AK = Object.fromEntries(C.annualKpis.map(k => [k.fy, k]));

// Price and model outputs
const price = M.price.last, shares = F.shares, mcap = price * C.shares.jun26FullyPaid; // Jun-26 fully paid shares (as in SAMMAANCAP.patch.js)
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.netWorth[b] / shares, bvJun26 = Q1.netWorth / (C.shares.jun26FullyPaid + 0.1);
const trailPb = price / bvJun26, fwdPbNow = price / F.bvps[1];

// Multiple derivation (from SAMMAANCAP.mult.js); checks that assumptions.json carries the derived numbers
const { HPB, HPB_IHC, HPB_PRE, byFy, PB5, PBIHC, PB_LEND, PE5, PEM, MULT, SENS, OWN5, fmPe, sPb } = MU;
const pbM = AS.valuation.blend.methods[0].multiple;
if (pbM.base !== MULT.base || pbM.bull !== MULT.bull || pbM.bear !== MULT.bear) console.warn(`SAMMAANCAP: P/B multiples ${JSON.stringify(pbM)} differ from derived ${JSON.stringify(MULT)}`);
const peM = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
if (peM.base !== PEM.base) console.warn(`SAMMAANCAP: P/E ${peM.base} differs from derived ${PEM.base}`);
const tpAt = m => Math.round(m * bvSep28 / 5) * 5;
const ihcMult = SENS[1].m, tpIhc = tpAt(ihcMult);
const fwdPbChart = sPb.map(([d, v]) => [d, Math.round(v * 100) / 100]);

// Peers at the 30-Sep-2026 close: trailing P/B on exact book (mult.js pbRow), P/E, FY26 ROE / ROA from Screener
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const numOf = s => Number(String(s).replace(/[^0-9.]/g, ''));
const at = (s, d) => { const f = (s || []).filter(([x, v]) => x <= d && v != null); return f.length ? f[f.length - 1][1] : null; };
function peer(sym) {
  const P = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const r5 = MU.pbRow(sym, MU.W5), wk = at(P.charts.price.Price, ASOF), c = closes[sym] ?? wk;
  const pe = at(P.charts.pe?.['Price to Earning'], ASOF);
  const T = P.tables['profit-loss'], bs = P.tables['balance-sheet'], i = T.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = jj => (bs.rows['Equity Capital']?.[jj] || 0) + (bs.rows.Reserves?.[jj] || 0), ta = jj => bs.rows['Total Assets']?.[jj];
  const pat = T.rows['Net Profit']?.[i], ok = j >= 0 && j0 >= 0;
  return { symbol: sym, price: c, mcapCr: Math.round(numOf(P.topRatios['Market Cap']) / numOf(P.topRatios['Current Price']) * c), pb: r5.cur, pbMed: r5.n > 200 ? r5.med : null, pbVs: r5.n > 200 ? r5.move : null,
    pe: pe > 0 ? pe * c / wk : null, roe: ok ? pat / ((nw(j) + nw(j0)) / 2) * 100 : null, roa: ok ? pat / ((ta(j) + ta(j0)) / 2) * 100 : null };
}
const PEER_SYMS = ['SAMMAANCAP', ...MU.SET, ...MU.RECENT, 'POONAWALLA', 'BAJFINANCE', 'LTF', 'SHRIRAMFIN'];
const PEERS = PEER_SYMS.map(peer), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const shortName = s => ({ SAMMAANCAP: 'Sammaan Capital', LICHSGFIN: 'LIC Housing Finance', PNBHOUSING: 'PNB Housing Finance', CANFINHOME: 'Can Fin Homes', AAVAS: 'Aavas Financiers', HOMEFIRST: 'Home First Finance', APTUS: 'Aptus Value Housing', AADHARHFC: 'Aadhar Housing Finance', BAJAJHFL: 'Bajaj Housing Finance', POONAWALLA: 'Poonawalla Fincorp', BAJFINANCE: 'Bajaj Finance', LTF: 'L&T Finance', SHRIRAMFIN: 'Shriram Finance' }[s] || s);

// Recoveries: how much of the forecast profit they are, and profit without them (after tax)
const tax = AS.taxRate[0] / 100;
const recShare = F.otherIncome.map((oi, i) => oi * (1 - tax) / F.pat[i] * 100);
const patExRec = F.otherIncome.map((oi, i) => F.pat[i] - oi * (1 - tax));
const q1Rec = 240 + 440; // net write-back + our pool share of fair-value gains (assumption; see assumptions.json)
const q1Core = Q1.pbt - q1Rec;

// Warrants: base case vs a no-conversion run of the same engine
const asNo = JSON.parse(JSON.stringify(AS)); asNo.capitalRaise = [0, 0, 0]; asNo.newShares = [0.287, 0, 0];
const FN = projectLender(M, asNo, baseOf(M, asNo, lenderHistory(M, asNo)));
const bvSep28No = (FN.bvps[1] + FN.bvps[2]) / 2;
const NOWARR = { bvSep28: bvSep28No, tp: tpAt(pbMult * bvSep28No / bvSep28), roe28: FN.roe[1], eps28: FN.eps[1] };

// Sensitivities used in the text
const rec500 = 500 * (1 - tax) / F.patAttrib[1] * 100; // ₹500 cr of recoveries, % of FY28E PAT
const cof10 = F.avgBorrowings[1] * 0.001 * (1 - tax) / F.patAttrib[1] * 100;

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside), ratingIhc = ratingFor((tpIhc / price - 1) * 100);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));

// Street
const ST = D.street.brokers, PJE = D.street.estimates.company;
const tpMed = ST.map(s => s.tp).sort((a, z) => a - z)[Math.floor(ST.length / 2)];

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, SRC, b, Q1, F26, PJ, QK, AK,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, bvJun26, trailPb, fwdPbNow,
  MU, HPB, HPB_IHC, HPB_PRE, byFy, PB5, PBIHC, PB_LEND, PE5, PEM, MULT, SENS, OWN5, fmPe, tpAt, ihcMult, tpIhc, fwdPbChart,
  PEERS, P, shortName, recShare, patExRec, q1Rec, q1Core, NOWARR, FN, rec500, cof10, rating, ratingIhc, buyBelow, sellAbove, ST, PJE, tpMed };
