// Aavas Financiers initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs, the
// built model and AAVAS.mult.js (own forward P/B and P/E history, housing-finance peers vs their medians, derived multiples,
// sensitivity rows). Written as of 30-Sep-2026 (Q1FY27 basis).
// Peer set (GUIDES eighth batch, matches BAJAJHFL.ctx.js HFC_SYMS): LICHSGFIN, PNBHOUSING, CANFINHOME, HOMEFIRST, APTUS,
// AADHARHFC, BAJAJHFL; AAVAS excluded as itself. Five-year sector move uses the five names with five years of P/B history;
// AADHARHFC (listed May-2024) and BAJAJHFL (Sep-2024) are recently listed and enter only the 12-month sensitivity row.
const fs = require('fs');
const path = require('path');
const X = require('./AAVAS.mult');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AAVAS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const { M, F, P, FAC, OWN, OWNPE, fmPb, fmPe, MULT, PEMULT, SENS, price, offer, offerFwdPb, fwdPb, fwdPbNow, fwdPeNow, peak, HFC, FIVE_SET } = X;
const V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, G27 = C.fy27Guidance, CVC = C.cvcDeal, GV = C.governance;

const shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.netWorth[b] / shares, eps26 = A.eps[b], bvJun26 = Q1.netWorth / shares;
const trailPb = price / bvps26, trailPbJun = price / bvJun26;
if (Math.abs(pbMult - MULT.base) > 0.001) console.warn(`AAVAS: derived P/B ${MULT.base}x differs from assumptions ${pbMult}x`);
if (Math.abs(peMult - PEMULT.base) > 0.001) console.warn(`AAVAS: derived P/E ${PEMULT.base}x differs from assumptions ${peMult}x`);
if (Math.abs(fmPb.median - Math.round(OWN.FROM.med * 10) / 10) > 0.051) console.warn('AAVAS: forwardMedianPb differs from the all-weekly median');

const shortName = s => ({ BAJAJHFL: 'Bajaj Housing Finance', LICHSGFIN: 'LIC Housing Finance', PNBHOUSING: 'PNB Housing Finance', CANFINHOME: 'Can Fin Homes', AAVAS: 'Aavas Financiers', APTUS: 'Aptus Value Housing', HOMEFIRST: 'Home First Finance', AADHARHFC: 'Aadhar Housing Finance' }[s] || s);

// Price path inside 2026 (weekly closes, Screener) for the text
const px = X.S.charts.price.Price.filter(([d]) => d <= ASOF);
const pxAt = d => px.filter(x => x[0] <= d).at(-1)[1];
const hi26 = px.filter(x => x[0] >= '2026-01-01').reduce((a, x) => (x[1] > a[1] ? x : a));
const pxJun = pxAt('2026-06-26'), pxJul = pxAt('2026-07-24');
const offerDisc = (price / offer - 1) * 100;

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers, CONS = D.street.consensus;
const tps = ST.map(s => s.tp), tpHi = Math.max(...tps), tpLo = Math.min(...tps);
const streetPb = tp => tp / bvSep28;

module.exports = { S: X.S, ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, shortDate, b, Q1, G27, CVC, GV,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, bvJun26, trailPb, trailPbJun, fwdPb, fwdPbNow, fwdPeNow, peak,
  P, FAC, OWN, OWNPE, fmPb, fmPe, MULT, PEMULT, SENS, HFC, FIVE_SET, shortName, offer, offerFwdPb, offerDisc, hi26, pxJun, pxJul,
  rating, buyBelow, sellAbove, ST, CONS, tpHi, tpLo, streetPb };
