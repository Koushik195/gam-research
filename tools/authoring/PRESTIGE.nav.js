// PRESTIGE: net asset value (NAV) cross-check, built the way the street builds it, on company figures at 30-Jun-2026.
// Inputs: data/raw/PRESTIGE/research/company.json (Q1FY27 presentation) and assumptions.json (hotel EBITDA forecast).
// One function, navOf(options): every sensitivity row changes one option and recomputes. Rs crore, Prestige's share.
//   Timing = years from now over which each group's cash is assumed to arrive, evenly (pvf = average discount factor).
//   Homes launched:  management's free cash flow from ongoing and completed projects (cash to collect + unsold stock - cost
//                    to finish) - overheads (5% of the cash to come) - tax on the margin not yet booked, over 5 years.
//                    Margin not yet booked = project margin (sale value less cost of development, 35%) x (revenue not yet
//                    recognised + unsold stock).
//   Pipeline:        management's free cash flow from upcoming projects - selling and overhead cost (8% of sales value)
//                    - tax on (sales value - cost of development - overheads), over years 1-8.
//   Land bank:       789 acres at Prestige's share x 1.7 floor-space index (Motilal Oswal's assumption) = 58 msf, priced at
//                    the sales value per developable sq ft of the mid- and entry-segment projects in the launch table (the
//                    land is mostly on the edges of Bengaluru), the pipeline's margin, developed at 6 msf a year once the
//                    present pipeline is launched: cash over years 4 to 4 + 58/pace. NOT a broker land value (sensitivity).
//   Rent, operating: FY27 exit rent x the segment EBITDA margin of FY26 (offices 83%, malls 55%) / cap rate.
//   Rent, pipeline:  each year's step-up in management's exit-rent schedule to FY31 x 90% (vacancy allowance) x margin /
//                    cap rate, discounted from the end of that year, less the cost still to spend (over three years).
//   Hotels:          EV/EBITDA on Sep-28E hotel EBITDA (15x, Motilal Oswal's multiple). Services: 10x FY26 EBITDA.
//   Net debt:        company net debt at 30-Jun-2026 + Prestige's share of joint-venture net debt (their assets are in the
//                    Prestige-share figures above). Consolidated debt includes partners' share in subsidiaries: conservative.
//   Not counted: business development after 30-Jun-2026, listed REIT units, any premium, the CPP Investments deal.
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'PRESTIGE', 'research');
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8')), ASJ = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const SH = 43.0730232, TAX = 25.168, ACRE_SF = 43560;
const BASE = { r: 12.5, ohSold: 5, ohNew: 8, capOp: 7.75, capNew: 8, occ: 90, mOffice: 83, mRetail: 55, fsi: 1.7, pace: 6, landStart: 4, hotelX: 15, servX: 10, priceCut: 0, landPs: null, landOff: false, resiPrem: 0, pipeRentOff: false };
const T = { launched: [0, 5], pipe: [1, 8], capex: [0, 3] };
const pvf = ([a, b], r) => { let s = 0; for (let k = a; k < b; k++) s += Math.pow(1 + r / 100, -(k + 0.5)); return s / (b - a); };
const R = C.resi, O = R.ongoing, U = R.upcoming, AN = C.annuity, Q = C.q1fy27, PL = C.pipeline, SB = ASJ.servicesBuild;
const midRows = [...PL.launchedQ1, ...PL.planned].filter(x => /Mid|Entry/.test(x[3])), LAND_PX = midRows.reduce((s, x) => s + x[4], 0) / midRows.reduce((s, x) => s + x[2], 0) * 10; // Rs per developable sq ft
const mOng = (O.saleValue - O.costOfDevelopment) / O.saleValue, mUp = (U.saleValue - U.costOfDevelopment) / U.saleValue;
const hotelEbitdaSep28 = (SB.hotelEbitda[1] + SB.hotelEbitda[2]) / 2, servEbitda = 98.9;
const steps = a => a.slice(1).map((v, i) => [v - a[i], i + 1.5]); // [step-up in exit rent, years from 30-Sep-2026 to that year end]

function navOf(o = {}) {
  const p = { ...BASE, ...o }, t = TAX / 100, cut = p.priceCut / 100;
  // 1 homes launched (a price cut hits unsold stock only; sold homes are contracted)
  const stockCut = O.stock * cut, fcfL = O.freeCashFlow - stockCut, ohL = (O.inflow - stockCut) * p.ohSold / 100, marL = mOng * (Q.unrecognisedRevenue + O.stock) - stockCut, taxL = t * (marL - ohL), netL = fcfL - ohL - taxL, fL = pvf(T.launched, p.r);
  const launched = { k: 'launched', name: 'Homes launched', gross: fcfL, oh: ohL, margin: marL, tax: taxL, net: netL, f: fL, v: netL * fL * (1 + p.resiPrem / 100) };
  // 2 pipeline
  const gdvU = U.saleValue * (1 - cut), fcfU = U.freeCashFlow - U.saleValue * cut, ohU = gdvU * p.ohNew / 100, marU = gdvU - U.costOfDevelopment, taxU = t * (marU - ohU), netU = fcfU - ohU - taxU, fU = pvf(T.pipe, p.r);
  const pipe = { k: 'pipe', name: 'Homes in the launch pipeline', gdv: gdvU, gross: fcfU, oh: ohU, margin: marU, tax: taxU, net: netU, f: fU, v: netU * fU * (1 + p.resiPrem / 100) };
  // 3 land bank
  const msf = C.land.pgAcres * ACRE_SF * p.fsi / 1e6, yrs = Math.ceil(msf / p.pace), TL = [p.landStart, p.landStart + yrs], fLd = pvf(TL, p.r);
  const gdvLd = msf * LAND_PX / 10 * (1 - cut), marLd = msf * LAND_PX / 10 * (mUp - cut), ohLd = gdvLd * p.ohNew / 100, netLd = (marLd - ohLd) * (1 - t);
  let landV = netLd * fLd; if (p.landPs != null) landV = p.landPs * SH; if (p.landOff) landV = 0;
  const land = { k: 'land', name: 'Land bank', msf, px: LAND_PX, gdv: gdvLd, margin: marLd, net: netLd, f: fLd, yrs, TL, v: landV, perAcre: landV / C.land.pgAcres };
  // 4 operating rent
  const offOp = AN.officeExitRent[0] * p.mOffice / 100 / (p.capOp / 100), retOp = AN.retailExitRent[0] * p.mRetail / 100 / (p.capOp / 100);
  const rentOp = { k: 'rentOp', name: 'Offices and malls earning rent', office: offOp, retail: retOp, v: offOp + retOp, noi: AN.officeExitRent[0] * p.mOffice / 100 + AN.retailExitRent[0] * p.mRetail / 100 };
  // 5 rent pipeline
  const pvSteps = a => steps(a).reduce((s, [d, y]) => s + d * Math.pow(1 + p.r / 100, -y), 0), fC = pvf(T.capex, p.r);
  const offNew = pvSteps(AN.officeExitRent) * p.occ / 100 * p.mOffice / 100 / (p.capNew / 100), retNew = pvSteps(AN.retailExitRent) * p.occ / 100 * p.mRetail / 100 / (p.capNew / 100);
  const offCapex = (AN.officeCapex.ongoingBalance + AN.officeCapex.upcomingBalance) * fC, retCapex = (AN.retailCapex.ongoingBalance + AN.retailCapex.upcomingBalance) * fC;
  const rentNew = { k: 'rentNew', name: 'Offices and malls being built or planned', office: offNew - offCapex, retail: retNew - retCapex, gross: offNew + retNew, capex: offCapex + retCapex, v: p.pipeRentOff ? 0 : offNew + retNew - offCapex - retCapex };
  // 6 hotels, 7 services, 8 net debt
  const hotels = { k: 'hotels', name: 'Hotels', ebitda: hotelEbitdaSep28, x: p.hotelX, v: p.hotelV != null ? p.hotelV : hotelEbitdaSep28 * p.hotelX };
  const serv = { k: 'serv', name: 'Property management and services', ebitda: servEbitda, v: servEbitda * p.servX };
  const debt = { k: 'debt', name: 'Net debt incl. share of joint ventures', v: -(Q.netDebt + Q.jvNetDebtShare) };
  const parts = [launched, pipe, land, rentOp, rentNew, hotels, serv, debt], nav = parts.reduce((s, x) => s + x.v, 0), gross = nav - debt.v;
  return { p, parts, nav, gross, navPs: nav / SH, by: Object.fromEntries(parts.map(x => [x.k, x])) };
}
const now = navOf(), BULL = { r: 11, capOp: 7.25, capNew: 7.5, occ: 95, pace: 9 }, BEAR = { r: 13.5, capOp: 8.5, capNew: 8.75, occ: 80, priceCut: 10 }, bullN = navOf(BULL), bearN = navOf(BEAR);
const exLand = now.nav - now.by.land.v;
module.exports = { C, ASJ, SH, TAX, BASE, T, pvf, LAND_PX, midRows, mOng, mUp, hotelEbitdaSep28, servEbitda, navOf, now, BULL, BEAR, bullN, bearN, exLand };
if (require.main === module) {
  const n0 = v => Math.round(v).toLocaleString('en-IN');
  for (const [nm, n] of [['base', now], ['bull', bullN], ['bear', bearN]]) console.log(nm, n.parts.map(x => `${x.k} ${n0(x.v)} (${(x.v / SH).toFixed(0)})`).join(' | '), '| NAV', n0(n.nav), 'per share', n.navPs.toFixed(1));
  console.log('land px', Math.round(LAND_PX), 'msf', now.by.land.msf.toFixed(1), 'gdv', n0(now.by.land.gdv), 'yrs', now.by.land.yrs, 'f', now.by.land.f.toFixed(3), 'per acre', now.by.land.perAcre.toFixed(1), '| mOng', mOng.toFixed(3), 'mUp', mUp.toFixed(3));
  for (const k of ['launched', 'pipe', 'rentOp', 'rentNew']) console.log(k, JSON.stringify(now.by[k], (q, v) => (typeof v === 'number' ? Math.round(v * 100) / 100 : v)));
}
