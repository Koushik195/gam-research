// LIC Housing Finance initiation: shared context for the Part B files (research.js, part2-6). Loads the research
// JSONs, the built model and LICHSGFIN.mult.js (own forward P/B, issue-neutral; housing-finance set's P/B move on exact
// book; sensitivities), and computes the street table, peer rows and rating once. As of 30-Sep-2026 (Q1FY27 basis).
//
// HOUSING-FINANCE PEER SET (this report): PNBHOUSING, CANFINHOME, AAVAS, HOMEFIRST, APTUS = the five listed HFCs with a
// five-year P/B history, excluding LICHSGFIN itself. AADHARHFC (listed May-2024) and BAJAJHFL (listed Sep-2024) have no
// five-year median: 12-month window only (sensitivity). SAMMAANCAP (ex-Indiabulls Housing) excluded: losses in FY25 and
// FY26 from legacy-book write-offs distort its book and P/B. Factor = median of the five peers' trailing P/B at the
// 30-Sep-2026 NSE close (close ÷ latest published book per share, Screener 'Book value' series) vs their own median since
// 30-Sep-2021, on exact book (Screener's P/B chart is rounded to 0.1x; NTPC.mult.js method): −35.4%.
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const MU = require('./LICHSGFIN.mult');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'LICHSGFIN', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LICHSGFIN.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'LIC Housing Finance investor updates and calls (Q4FY26-Q1FY27), Annual Reports FY2021-22 to FY2025-26, Screener.in (consolidated), GAM Research';
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26 in actuals
const Q1 = C.q1fy27, F26 = C.fy26, QC = C.q1call, PREF = C.preferentialIssue, GV = C.governance;
const kp = fy => C.annualKpis.find(k => k.fy === fy);

// Price and model outputs
const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.netWorth[b] / shares, eps26 = A.eps[b];
const trailPb = price / bvps26, fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], trailPe = price / eps26;
const { HPB, HPB_RAW, HPB12, HPBpost, PB5, OWN5, PB12, PBpost, PB_ALL, PB_LEND, RC, MULT, PEM, SENS, HPE, PE5, OWNPE, SET, RECENT, sPb, pbLong, byFy, nPre } = MU;
if (Math.abs(MULT.base - pbMult) > 0.001) console.warn(`LICHSGFIN: derived P/B ${MULT.base}x differs from assumptions ${pbMult}x`);
if (Math.abs(PEM.base - peMult) > 0.001) console.warn(`LICHSGFIN: derived P/E ${PEM.base}x differs from assumptions ${peMult}x`);
const r5 = v => Math.round(v / 5) * 5, tpAt = m => r5(m * bvSep28), up = v => pc((v / price - 1) * 100);
const shortName = s => ({ LICHSGFIN: 'LIC Housing Finance', PNBHOUSING: 'PNB Housing Finance', CANFINHOME: 'Can Fin Homes', AAVAS: 'Aavas Financiers', HOMEFIRST: 'Home First Finance', APTUS: 'Aptus Value Housing', AADHARHFC: 'Aadhar Housing Finance', BAJAJHFL: 'Bajaj Housing Finance', SAMMAANCAP: 'Sammaan Capital' }[s] || s);

// Peer table: trailing P/B (exact) vs five-year median, P/E vs median, FY26 ROE / ROA and size from screener.json
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
function peerFacts(s) {
  const S = raw(s), pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], i = pl.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = jj => (bs.rows['Equity Capital']?.[jj] || 0) + (bs.rows.Reserves?.[jj] || 0), ta = jj => bs.rows['Total Assets']?.[jj], pat = pl.rows['Net Profit']?.[i];
  const r = [...PB5.rows, OWN5, ...RC].find(x => x.s === s), pe = [...PE5.rows, OWNPE].find(x => x.s === s);
  return { s, basis: S.basis, assets: ta(j), roe: j0 >= 0 ? pat / ((nw(j) + nw(j0)) / 2) * 100 : null, roa: j0 >= 0 ? pat / ((ta(j) + ta(j0)) / 2) * 100 : null, pat,
    pb: r?.cur, pbMed: r?.med, pbMove: r?.move, pe: pe?.cur, peMed: pe?.med, peMove: pe?.move, mcap: r ? r.close * (S.topRatios ? Number(String(S.topRatios['Market Cap']).replace(/[^0-9.]/g, '')) / Number(String(S.topRatios['Current Price']).replace(/[^0-9.]/g, '')) : 0) : null };
}
const PEERS = ['LICHSGFIN', ...SET, ...RECENT].map(peerFacts), P = Object.fromEntries(PEERS.map(p => [p.s, p]));

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers, CONS = D.street.consensus, SE = D.street.streetEstimates;
const tps = ST.map(s => s.tp), tpHi = Math.max(...tps), tpLo = Math.min(...tps);
const sv = tps.slice().sort((a, z) => a - z), tpMed = sv.length % 2 ? sv[(sv.length - 1) / 2] : (sv[sv.length / 2 - 1] + sv[sv.length / 2]) / 2;
const streetAtOurBook = r5(0.6 * F.bvps[1]); // the street's 0.6x on our FY28E book
const s12 = SENS[2], under = tpAt(s12.m); // last-12-month row: the value we would underwrite

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, SRC, b, Q1, F26, QC, PREF, GV, kp,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, trailPb, fwdPbNow, fwdPeNow, trailPe, r5, tpAt, up, shortName,
  HPB, HPB_RAW, HPB12, HPBpost, PB5, OWN5, PB12, PBpost, PB_ALL, PB_LEND, RC, MULT, PEM, SENS, HPE, PE5, OWNPE, SET, RECENT, sPb, pbLong, byFy, nPre,
  PEERS, P, rating, buyBelow, sellAbove, ST, CONS, SE, tpHi, tpLo, tpMed, streetAtOurBook, s12, under };

if (require.main === module) {
  console.log({ price, trailPb: n2(trailPb), fwdPbNow: n2(fwdPbNow), trailPe: n1(trailPe), pbMult, bvSep28: n1(bvSep28), tp: V.tp, upside: n1(V.upside), rating, buyBelow, sellAbove, tpMed, streetAtOurBook, under });
  PEERS.forEach(p => console.log(p.s, p.basis, n0(p.assets), n1(p.roe), n2(p.roa), n2(p.pb || 0), n2(p.pbMed || 0), n1(p.pbMove || 0), n1(p.pe || 0), n1(p.peMove || 0), n0(p.mcap || 0)));
}
