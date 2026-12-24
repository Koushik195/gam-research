// IFCI initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs and the built
// model, takes the multiple derivation from IFCI.mult.js (own forward P/B since 1-Apr-2024, the turnaround window, ×
// the government financiers' same-window move) and computes the net-asset-value cross-check once. As of 30-Sep-2026.
// Peer set for this report: PFC, RECLTD, IRFC, HUDCO, IREDA (government financiers; GAM Research's 21-Dec-2026 decision
// for IREDA). Ten-lender house set and "no factor" are sensitivity rows only.
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const X = require('./IFCI.mult');
const { M, A, F, price, OWN, OWNRAW, OWN21, OWNPRE, FAC, MULT, bvSep28, P, GOV, TEN, SENS, fwdPb, peak, low } = X;
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'IFCI', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const V = M.forecast.dcf, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'IFCI Annual Reports FY2024-25 and FY2025-26, Q1FY27 results (11-Aug-2026), Screener.in (consolidated), GAM Research';
const b = A.labels.length - 1;
if (A.labels[b] !== 'FY26') throw new Error(`IFCI: last actual year ${A.labels[b]}`);
if (Math.abs(F.shares - 269.4314331) > 1e-6) throw new Error(`IFCI: engine shares ${F.shares}`);
const K = Object.fromEntries(C.annualKpis.map(k => [k.fy, k])), K26 = K.FY26, Q1 = C.q1fy27, QC = Q1.consolidated, QS = Q1.standalone, SH = C.shcil;
const shares = F.shares, mcap = price * shares;
const mv = key => V.blend.methods.find(m => m.key === key);
const pbMult = mv('pb').mult;
const bvps26 = K26.equityOwners / shares, trailPb = price / bvps26, fwdPbNow = price / F.bvps[1], eps26 = K26.patOwners / shares;

// Net asset value at 30-Sep-2026: owners' equity at Mar-26 + Q1FY27 owners' profit and OCI + owners' share of the NSE
// re-mark to the 30-Sep close (after deferred tax at 14.95%). The OFS shares sold at Rs1,785 are valued at the close
// (difference ~Rs1.4 cr). GAM arithmetic.
const TAX = 0.1495, nseVal = SH.nseSharesApprox * SH.nseClose30Sep, nseUplift = nseVal - K26.fvociEquity;
const remarkOwners = nseUplift * (1 - TAX) * SH.stake / 100;
const nav = K26.equityOwners + QC.patOwners + 23.67 + remarkOwners, navPs = nav / shares, pNav = price / navPs;
const lookNse = nseVal * (1 - TAX) * SH.stake / 100; // IFCI's look-through NSE value net of tax on the whole gain over cost (~nil)
const impliedShcilPremium = (mcap - nav) / (SH.stake / 100); // what the price implies for SHCIL's franchise above its book
const shcilCorePat = SH.fy26.pat - K26.dividendIncome * 0.75; // SHCIL PAT less NSE dividends after ~25% tax (approx.)

// Price history facts (weekly closes)
const PX = X.S.charts.price.Price.filter(([d]) => d <= '2026-09-30');
const pxIn = (from, to) => PX.filter(([d]) => d >= from && d <= to).map(x => x[1]);
const hi52 = Math.max(...pxIn('2025-10-01', '2026-09-30'), price), lo52 = Math.min(...pxIn('2025-10-01', '2026-09-30'), price);
const pxPeak = PX.filter(([d]) => d >= '2024-01-01').reduce((a, x) => (x[1] > a[1] ? x : a));

const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const shortName = s => ({ PFC: 'Power Finance Corp.', RECLTD: 'REC', IRFC: 'IRFC', HUDCO: 'HUDCO', IREDA: 'IREDA', BAJFINANCE: 'Bajaj Finance', CHOLAFIN: 'Cholamandalam', SHRIRAMFIN: 'Shriram Finance', MUTHOOTFIN: 'Muthoot Finance', SBICARD: 'SBI Cards', MANAPPURAM: 'Manappuram', LTF: 'L&T Finance', 'M&MFIN': 'M&M Financial', POONAWALLA: 'Poonawalla Fincorp', ABCAPITAL: 'Aditya Birla Capital' }[s] || s);
if (Math.abs(MULT.base - pbMult) > 0.001) console.warn(`IFCI: derived P/B ${MULT.base}x differs from assumptions ${pbMult}x`);

module.exports = { ...X, ROOT, RD, C, D, SG, V, AS, SC, fin, ASOF_TXT, n0, n1, n2, pc, pc1, SRC, b, K, K26, Q1, QC, QS, SH, shares, mcap, mv, pbMult, bvps26, trailPb, fwdPbNow, eps26,
  TAX, nseVal, nseUplift, remarkOwners, nav, navPs, pNav, lookNse, impliedShcilPremium, shcilCorePat, hi52, lo52, pxPeak, rating, buyBelow, sellAbove, shortName };

if (require.main === module) {
  console.log({ price, mcap: n0(mcap), bvps26: n2(bvps26), trailPb: n2(trailPb), fwdPbNow: n2(fwdPbNow), nseVal: n0(nseVal), nseUplift: n0(nseUplift), remarkOwners: n0(remarkOwners), nav: n0(nav), navPs: n2(navPs), pNav: n2(pNav), lookNse: n0(lookNse), impliedShcilPremium: n0(impliedShcilPremium), shcilCorePat: n0(shcilCorePat), hi52, lo52, pxPeak, rating, tp: V.tp, up: V.upside, buyBelow, sellAbove, bull: SC.bull.tp, bear: SC.bear.tp, jpb: mv('jpb').value, ri: mv('ri').value, impliedRoe: V.impliedRoe });
}
