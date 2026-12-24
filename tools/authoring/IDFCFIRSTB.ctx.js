// IDFC First Bank initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs and
// the built model and computes the valuation inputs once: own forward P/B (IDFCFIRSTB.mult.js), the bank set's P/B
// move (FEDERALBNK.bankset.js, read only; IDFC First is outside the set, so all four usable members), the multiple
// derivation and sensitivities, forward P/E, peers at the 30-Sep-2026 close and the street table. As of 30-Sep-2026.
// Method note followed: top of FEDERALBNK.ctx.js. Where we differ: fee & other income is moved into Revenue by
// IDFCFIRSTB.patch.js (the note keeps it in otherIncome), so the engine's cost-to-income and PPOP match the bank's own
// definitions; PBT and profit are the same either way.
const fs = require('fs');
const path = require('path');
const { forwardMedian, forwardSeries } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const BS = require('./FEDERALBNK.bankset');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'IDFCFIRSTB', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IDFCFIRSTB.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'IDFC First Bank investor presentations and calls (Q4FY26, Q1FY27), Screener.in (consolidated), GAM Research';
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, G27 = C.fy27Guidance, LT = C.longTermGuidance, K26 = C.fy26;

// Price and model outputs
const price = M.price.last, sharesNow = Q1.sharesCr, mcap = price * sharesNow;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b], bvpsJun26 = Q1.bvps;
const epsCagr = (Math.pow(F.eps[2] / eps26, 1 / 3) - 1) * 100;
// Bank-definition ratios the engine does not produce (company basis, cited): NIM on interest-earning assets, C:I ex trading
const bankNim = { FY26: K26.nim, Q1FY27: Q1.nim };

// Own forward P/B and the derivation (IDFCFIRSTB.mult.js)
const MU = require('./IDFCFIRSTB.mult').compute(M);
const r2 = x => Math.round(x * 100) / 100;
const PB = { med: r2(MU.medAdj), medRaw: r2(MU.medRaw), med5: r2(MU.med5), post: r2(MU.medPostMfi), pre: r2(MU.medPreMfi), p25: r2(MU.p25), p75: r2(MU.p75), min: r2(MU.min), max: r2(MU.max), now: r2(MU.fwdNow) };
const fwdPb = MU.adj.filter((_, i) => i % 1 === 0).map(([d, v]) => [d, r2(v)]);
const setMove = MU.set.move, setMove5 = MU.set5.move, largeMove = MU.large.move, allNineMove = MU.allNine.move, ownTrail = MU.trail;
const derivedRaw = MU.medAdj * (1 + setMove / 100);
if (Math.abs(MU.derived - pbMult) > 0.001) console.warn(`IDFCFIRSTB: derived P/B ${MU.derived}x differs from assumptions ${pbMult}x`);
const tpAt = x => Math.round(x * bvSep28 / 5) * 5;
const SENS = Object.fromEntries(Object.entries(MU.sens).map(([k, v]) => [k, { mult: r2(v), tp: tpAt(v) }]));
// Forward P/E (cross-check): house forwardMedian (trough years FY22, FY25, FY26 left out)
const fmPe = forwardMedian('IDFCFIRSTB', M);
const fwdPe = forwardSeries('IDFCFIRSTB', M, 'eps').filter(x => x[0] >= '2018-04-01');
const fwdPeNow = price / F.eps[1], fwdPbNow = price / F.bvps[1], trailPbNow = price / bvpsJun26;

// Peers at the 30-Sep-2026 close (bank-set rows) with FY26 ROE / ROA from Screener
function peerRow(sym) {
  const r = BS.bank(sym), P = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const pl = P.tables['profit-loss'], bs = P.tables['balance-sheet'], i = pl.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = k => (bs.rows['Equity Capital']?.[k] || 0) + (bs.rows.Reserves?.[k] || 0), ta = k => bs.rows['Total Assets']?.[k];
  const pat = pl.rows['Net Profit']?.[i];
  const numOf = s => Number(String(s).replace(/[^0-9.]/g, ''));
  return { sym, name: r.name, pb: r.pbNow, med: r.medTrail, move: r.moveTrail, excluded: BS.EXCLUDED[sym] || null,
    roe: pat / ((nw(j) + nw(j0)) / 2) * 100, roa: pat / ((ta(j) + ta(j0)) / 2) * 100, mcapCr: numOf(P.topRatios['Market Cap']) / numOf(P.topRatios['Current Price']) * r.close };
}
const PEER_SYMS = [...BS.MEMBERS, ...BS.LARGE];
const PEERS = PEER_SYMS.map(peerRow), P = Object.fromEntries(PEERS.map(p => [p.sym, p]));
const shortName = s => ({ FEDERALBNK: 'Federal Bank', AUBANK: 'AU Small Finance Bank', IDFCFIRSTB: 'IDFC First Bank', RBLBANK: 'RBL Bank', BANDHANBNK: 'Bandhan Bank', CUB: 'City Union Bank', KARURVYSYA: 'Karur Vysya Bank', INDUSINDBK: 'IndusInd Bank', YESBANK: 'Yes Bank', HDFCBANK: 'HDFC Bank', ICICIBANK: 'ICICI Bank', AXISBANK: 'Axis Bank', KOTAKBANK: 'Kotak Mahindra Bank' }[s] || s);

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers, EST = D.street.estimates;
const tps = ST.map(s => s.tp).sort((x, y) => x - y), tpHi = tps.at(-1), tpLo = tps[0], tpMed = BS.med(tps), tpAvg = tps.reduce((a, c) => a + c, 0) / tps.length;

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, SRC, shortDate, b, Q1, G27, LT, K26,
  price, sharesNow, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, bvpsJun26, epsCagr, bankNim,
  MU, PB, fwdPb, setMove, setMove5, largeMove, allNineMove, ownTrail, derivedRaw, tpAt, SENS, fmPe, fwdPe, fwdPeNow, fwdPbNow, trailPbNow,
  PEERS, P, BS, shortName, rating, buyBelow, sellAbove, ST, EST, tpHi, tpLo, tpMed, tpAvg };
