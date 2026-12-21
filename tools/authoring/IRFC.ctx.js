// IRFC initiation: shared context for the Part B files (research.js, part2-6b). Loads the research JSONs, the built
// model and the multiple derivation (IRFC.mult.js), and computes the valuation inputs once: forward P/B and P/E on
// every weekly close since Apr-2021 (plus the 30-Sep-2026 close) for the charts, the peer tables, the rating and the
// tax-shield sensitivity. Written as of 30-Sep-2026 (Q1FY27 basis).
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const X = require('./IRFC.mult');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'IRFC', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const { M, F, A } = X;
const V = M.forecast.dcf, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'IRFC annual reports (FY23, FY25, FY26), Q4FY26 and Q1FY27 results and calls, Screener.in (standalone = whole company), GAM Research';
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, F26 = C.fy26, GD = C.guidance, FU = C.funding, OW = D.ownership, MK = D.market, IN = D.industry;

// Price and model outputs
const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b], bvJun26 = Q1.netWorth / shares;
const fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], trailPb = price / bvps26, trailPbJun = price / bvJun26, trailPe = price / eps26;
if (Math.abs(X.MULT.pb.base - pbMult) > 0.001 || Math.abs(X.MULT.pe.base - peMult) > 0.001) console.warn(`IRFC: derived ${X.MULT.pb.base}x / ${X.MULT.pe.base}x differ from assumptions ${pbMult}x / ${peMult}x`);
const MU = AS.valuation.blend.methods[0].multiple;
if (MU.bull !== X.MULT.pb.bull || MU.bear !== X.MULT.pb.bear) console.warn(`IRFC: bull/bear ${MU.bull}/${MU.bear} vs derived ${X.MULT.pb.bull}/${X.MULT.pb.bear}`);
const tpAt = x => Math.round(x * bvSep28);

// Forward P/B and P/E on every weekly close since Apr-2021 plus the 30-Sep close (charts only; the median uses the
// house points in IRFC.mult.js).
const px = X.pxAll.filter(([d]) => d >= '2021-04-01').slice();
if (px.at(-1)[0] < ASOF) px.push([ASOF, price]);
const fwdPb = px.map(([d, p]) => [d, Math.round(p / X.BV[X.fyOf(d)] * 100) / 100]);
const fwdPe = px.map(([d, p]) => [d, Math.round(p / X.ADJ[X.fyOf(d)] * 10) / 10]);

// Peer tables (ten lenders = base factor; government financiers = sensitivity)
const shortName = s => ({ BAJFINANCE: 'Bajaj Finance', CHOLAFIN: 'Cholamandalam', SHRIRAMFIN: 'Shriram Finance', MUTHOOTFIN: 'Muthoot Finance', SBICARD: 'SBI Cards', MANAPPURAM: 'Manappuram',
  LTF: 'L&T Finance', 'M&MFIN': 'M&M Financial', POONAWALLA: 'Poonawalla Fincorp', ABCAPITAL: 'Aditya Birla Capital', PFC: 'Power Finance Corp', RECLTD: 'REC', HUDCO: 'HUDCO', IRFC: 'IRFC' }[s] || s);
const fmtMove = v => (v == null ? '–' : pc1(v));
const peerRow = r => [shortName(r.s), `${n2(r.pb)}x`, `${n1(r.pbMed)}x`, fmtMove(r.pbMove), `${n2(r.exCur)}x / ${n2(r.exMed)}x`, fmtMove(r.exMove), `${n1(r.pe)}x`, `${n1(r.peMed)}x`, fmtMove(r.peMove)];

// Ten basis points of NIM (or credit cost) on FY28E average AUM, as % of FY28E profit (no tax)
const bp10 = F.avgAum[1] * 0.001 / F.patAttrib[1] * 100;
// Tax-shield sensitivity: full 25.17% tax from FY27E. Book loses tax x (1 - payout) of each year's profit.
const T = 0.2517, keep = 1 - AS.payout[0] / 100;
const dBv28 = T * (F.pat[0] + F.pat[1]) * keep / shares, dBv29 = T * (F.pat[0] + F.pat[1] + F.pat[2]) * keep / shares;
const taxTp = pbMult * (bvSep28 - (dBv28 + dBv29) / 2), taxEps28 = F.eps[1] * (1 - T);

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, CONS = D.street.consensus;

// Bridge check for FY27E AUM (assumptions _aumGrowthWhy): opening + non-MoR disbursements + capitalised interest -
// MoR capital recovery - non-MoR repayments
const BR = [[38000, 4250, 25000, 2000], [42000, 2300, 27000, 4000], [46000, 700, 29000, 6000]];
let aumB = C.annualKpis.find(k => k.fy === 'FY26').aum;
const bridge = BR.map(([dis, cap, rec, rep], i) => { const open = aumB; aumB = open + dis + cap - rec - rep; return { y: F.years[i], open, dis, cap, rec, rep, close: aumB, model: F.aum[i] }; });
bridge.forEach(r => { if (Math.abs(r.close - r.model) / r.model > 0.002) console.warn(`IRFC: AUM bridge ${r.y} ${r.close} vs model ${Math.round(r.model)}`); });

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, X, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, SRC, shortDate, b, Q1, F26, GD, FU, OW, MK, IN,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, bvJun26, fwdPbNow, fwdPeNow, trailPb, trailPbJun, trailPe, MU, tpAt, fwdPb, fwdPe,
  shortName, peerRow, fmtMove, bp10, T, taxTp, taxEps28, dBv28, dBv29, rating, buyBelow, sellAbove, ST, CONS, bridge };
if (require.main === module) {
  console.log({ price, pbMult, bvSep28: n2(bvSep28), tp: V.tp, up: n1(V.upside), rating, buyBelow, sellAbove, fwdPbNow: n2(fwdPbNow), fwdPeNow: n1(fwdPeNow), trailPb: n2(trailPb), trailPbJun: n2(trailPbJun), bp10: n1(bp10), taxTp: n1(taxTp), taxEps28: n2(taxEps28) });
  console.log(bridge.map(r => `${r.y} ${r.close} vs ${Math.round(r.model)}`).join(' | '));
}
