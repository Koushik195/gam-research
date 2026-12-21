// IREDA initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs and the built
// model, takes the multiple derivation from IREDA.mult.js (own forward P/B since 1-Mar-2024 × the government financiers' same-window
// P/B move, per GAM Research's 21-Dec-2026 decision; the ten-lender set and the post-break window as sensitivities) and computes the shared numbers once.
// Written as of 30-Sep-2026 (Q1FY27 basis).
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const X = require('./IREDA.mult');
const { M, A, F, SC, price, OWN, OWNPE, FAC, MULT, PEMULT, bvSep28, epsSep28, P, TEN, GOV } = X;
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'IREDA', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const V = M.forecast.dcf, AS = M.forecast.assumptions, fin = M.fin;
const ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'IREDA presentations and annual reports (FY24-Q1FY27), Screener.in (consolidated; standalone for FY22-FY23), GAM Research';
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
if (A.labels[b] !== 'FY26') throw new Error(`IREDA: last actual year ${A.labels[b]}, expected FY26`);
if (Math.abs(F.shares - 280.9231268) > 1e-6) throw new Error(`IREDA: engine shares ${F.shares} (base.shares not applied?)`);
const Q1 = C.q1fy27, F26 = C.fy26, ST2 = C.stressed, FU = C.funding, CAP = C.capital;

// Model outputs
const shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, peMult = mv('pe').mult;
if (Math.abs(pbMult - MULT.base) > 1e-9 || Math.abs(peMult - PEMULT.base) > 1e-9) console.warn(`IREDA: assumptions multiples (${pbMult}x, ${peMult}x) differ from derived (${MULT.base}x, ${PEMULT.base}x): run IREDA.val.js then model.js`);
if (Math.abs(mv('pb').metric - bvSep28) > 0.01) console.warn(`IREDA: Sep-28E book ${mv('pb').metric} vs ${bvSep28}`);
const bvps26 = A.bvps[b], eps26 = A.eps[b], bvJun26 = Q1.bvps;
const fwdPbNow = price / F.bvps[1], fwdPb27 = price / F.bvps[0], fwdPeNow = price / F.eps[1], trailPb = price / bvps26, trailPbJun = price / bvJun26, trailPe = price / eps26;
const ke = V.ke, impliedRoe = V.g + (price / V.book) * (ke - V.g); // ROE the price implies at the justified-P/B formula (Sep-27E book)
const tpAt = x => Math.round(x * bvSep28 / 10) * 10;

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const bull = SC.bull, bear = SC.bear;

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers, CUR = ST.filter(s => !s.stale), CONS = D.street.consensus, SE = D.street.streetEstimates;
const icici = ST.find(s => s.broker.startsWith('ICICI Securities (ICICI')), hdfc = ST.find(s => s.broker === 'HDFC Securities');
const tps = CUR.map(s => s.tp), tpHi = Math.max(...tps), tpLo = Math.min(...tps);

// Peers
const shortName = s => ({ BAJFINANCE: 'Bajaj Finance', CHOLAFIN: 'Cholamandalam', SHRIRAMFIN: 'Shriram Finance', MUTHOOTFIN: 'Muthoot Finance', SBICARD: 'SBI Cards', MANAPPURAM: 'Manappuram', LTF: 'L&T Finance', 'M&MFIN': 'M&M Financial', POONAWALLA: 'Poonawalla Fincorp', ABCAPITAL: 'Aditya Birla Capital', PFC: 'Power Finance Corp', RECLTD: 'REC', IRFC: 'IRFC', HUDCO: 'HUDCO' }[s] || s);
const PEERROWS = [...TEN, ...GOV].map(s => P[s]);

// Loan-mix helpers
const MIX = SG.mix, mixAt = (name, i) => MIX.find(r => r[0] === name)[i], share = (v, tot) => v / tot * 100;
const MT = SG.mixTotal;

module.exports = { ...X, ROOT, RD, C, D, SG, V, AS, fin, fi, ASOF_TXT, n0, n1, n2, pc, pc1, SRC, b, Q1, F26, ST2, FU, CAP,
  shares, mcap, mv, pbMult, peMult, bvps26, eps26, bvJun26, fwdPbNow, fwdPb27, fwdPeNow, trailPb, trailPbJun, trailPe, ke, impliedRoe, tpAt,
  rating, buyBelow, sellAbove, bull, bear, ST, CUR, CONS, SE, icici, hdfc, tpHi, tpLo, shortName, PEERROWS, MIX, mixAt, share, MT };

if (require.main === module) {
  console.log({ price, tp: V.tp, upside: V.upside, rating, buyBelow, sellAbove, pbMult, peMult, bvSep28, epsSep28, fwdPbNow, fwdPb27, trailPb, trailPbJun, ke, impliedRoe, bullTp: bull.tp, bearTp: bear.tp, jpb: mv('jpb').value, ri: mv('ri').value, pe: mv('pe').value });
  console.log('bull', bull.bvps, bull.eps, 'bear', bear.bvps, bear.eps, bear.roe);
}
