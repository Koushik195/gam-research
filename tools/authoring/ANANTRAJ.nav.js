// ANANTRAJ: net asset value (NAV) cross-check, built the way the street builds it, on company figures. Rs crore.
// Inputs: data/raw/ANANTRAJ/research/company.json and the model's data-centre forecasts. One function, navOf(options): every
// sensitivity row changes one option and recomputes. Valued at 31-Mar-2026 (the last published balance sheet; the company
// published no balance sheet, cash or sales figure for Q1FY27) and rolled forward half a year at the discount rate.
//   Timing = years over which each group's cash is assumed to arrive, evenly (pvf = average discount factor).
//   1 Owed by buyers:  unbilled revenue + trade receivables - customer advances at 31-Mar-2026: money due for work already
//                      booked as revenue (and taxed), collected over two years.
//   2 Estate Residences (sold out, Rs1,850 cr): the part not yet built. At the Q2FY26 call Rs168 cr of Rs490 cr of construction
//                      cost had been spent; completion is due June 2027. We assume half was unbuilt at 31-Mar-2026 (ours) and
//                      that revenue is booked in step with construction: sales value still to book - cost to finish -
//                      overheads (5%) - tax, over two years. The money for the built half is inside part 1.
//   3 Launched / ready: Estate Apartments 1 and 2, The Estate One, Group Housing 3: company sales value x (1 - construction
//                      cost ratio of The Estate Residences, 26.5% - selling and overheads 8%) less tax at 25.17%, over six
//                      years. Land is owned; its book cost is not deducted for tax (conservative). Aashray 2 (affordable,
//                      Rs350 cr): 10% net margin.
//   4 Rest of township: 11.41 msf ongoing and planned in Sector 63A less the named projects = about 7.5 msf, developed at
//                      1 msf a year once the named projects are launched (years 4 onward), at the Rs18,000 per sq ft achieved
//                      at The Estate Residences and the same economics. NOT a broker land value. Delhi land (83 acres, no
//                      approvals or plan published) and the Birla Navya joint venture's remaining cash: nil (rows).
//   5 Rent, earning:   about Rs95 cr a year (Motilal Oswal, 11-Aug-2026) x 90% / cap rate 8%.
//   6 Rent, building:  Anant Raj Center 1 extension (Rs55 cr a year) and Ashok Tower (0.12 msf x Rs100 a sq ft a month) x 90%
//                      / 8.5%, discounted three years, less cost to build 6.1 lakh sq ft at Rs5,000 a sq ft (ours).
//   7 Data centres:    discounted cash flow of the plan that is funded (117 MW by FY28-29): our FY27E-FY29E revenue and 70%
//                      margin, then growth fading from 25% to 5% by FY35, upkeep capex 12% of revenue, tax 25.17%, 12.5%
//                      discount rate, 4% terminal growth (Motilal Oswal's). No value for the 240 MW not yet funded.
//   8 Net cash:        cash and deposits less borrowings at 31-Mar-2026 (lease liabilities left out).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'ANANTRAJ', 'research');
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8')), ASJ = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const SH = C.shares.crore, TAX = 25.168, B = C.fy26.bs, R = C.resi, RT = C.rent;
const BASE = { r: 12.5, unbuilt: 50, ohSold: 5, ohNew: 8, pace: 1, landStart: 4, landPx: R.gh1.asp, cap: 8, capNew: 8.5, rentMargin: 90, buildCost: 5000, dcG: [25, 18, 12, 8, 6, 5, 5], dcMargin: 70, dcUpkeep: 12, dcTg: 4, dcCapexShare: [900, 1350, 1050], dcScale: 1,
  priceCut: 0, landOff: false, delhiPerAcre: 0, navyaCash: 0, center2: false, dcValue: null };
const T = { owed: [0, 2], gh1: [0, 2], pipe: [0, 6] };
const pvf = ([a, b], r) => { let s = 0; for (let k = a; k < b; k++) s += Math.pow(1 + r / 100, -(k + 0.5)); return s / (b - a); };
const DCS = ASJ.segments.find(s => s.key === 'dc'), dcRev3 = DCS.growth.reduce((a, g) => a.concat([(a.length ? a[a.length - 1] : DCS.base) * (1 + g / 100)]), []);
const costRatio = (R.gh1.costSpentNov25 + R.gh1.costToSpendNov25) / R.gh1.gdv, namedMsf = R.gh1.msf + R.apartments1.msf + R.apartments2.msf + R.gh2.msf + R.gh3.msf, restMsf = R.ongoingPlannedMsf - namedMsf;
const pipeGdv = R.apartments1.gdv + R.apartments2.gdv + R.gh2.gdv + R.gh3.gdv, newSf = (490000 + RT.ashokTowerMsf * 1e6), ashokRent = RT.ashokTowerMsf * 1e6 * RT.ashokTowerRentPerSfMonth * 12 / 1e7;

function dcDcf(p) {
  const t = TAX / 100, rows = []; let rev = 0;
  for (let i = 0; i < 3 + p.dcG.length; i++) {
    rev = i < 3 ? dcRev3[i] * p.dcScale : rev * (1 + p.dcG[i - 3] / 100);
    const ebitda = rev * p.dcMargin / 100, upkeep = rev * p.dcUpkeep / 100, capex = i < 3 ? p.dcCapexShare[i] : upkeep, tax = Math.max(0, ebitda - upkeep) * t, fcf = ebitda - tax - capex, f = Math.pow(1 + p.r / 100, -(i + 0.5));
    rows.push({ fy: `FY${27 + i}E`, rev, ebitda, tax, capex, fcf, f, pv: fcf * f });
  }
  const last = rows[rows.length - 1], tv = last.fcf * (1 + p.dcTg / 100) / ((p.r - p.dcTg) / 100), pvTv = tv * Math.pow(1 + p.r / 100, -rows.length), pvFlows = rows.reduce((s, x) => s + x.pv, 0);
  return { rows, tv, pvTv, pvFlows, ev: pvFlows + pvTv };
}

function navOf(o = {}) {
  const p = { ...BASE, ...o }, t = TAX / 100, cut = p.priceCut / 100, roll = Math.pow(1 + p.r / 100, 0.5);
  const owedG = B.unbilledRevenue + B.tradeReceivables - B.customerAdvances, owed = { k: 'owed', name: 'Money owed by home buyers for work already booked', gross: owedG, f: pvf(T.owed, p.r), v: owedG * pvf(T.owed, p.r) * roll };
  const u = p.unbuilt / 100, revG = R.gh1.gdv * u, costG = (R.gh1.costSpentNov25 + R.gh1.costToSpendNov25) * u, ohG = revG * p.ohSold / 100, taxG = (revG - costG - ohG) * t, netG = revG - costG - ohG - taxG;
  const gh1 = { k: 'gh1', name: 'The Estate Residences: the part not yet built', rev: revG, cost: costG, oh: ohG, tax: taxG, net: netG, f: pvf(T.gh1, p.r), v: netG * pvf(T.gh1, p.r) * roll };
  const gdvP = pipeGdv * (1 - cut), costP = pipeGdv * costRatio, ohP = gdvP * p.ohNew / 100, taxP = (gdvP - costP - ohP) * t, netP = gdvP - costP - ohP - taxP + R.aashray2.gdv * 0.10;
  const pipe = { k: 'pipe', name: 'Projects launched or ready to launch', gdv: gdvP, cost: costP, oh: ohP, tax: taxP, net: netP, f: pvf(T.pipe, p.r), v: netP * pvf(T.pipe, p.r) * roll };
  const yrs = Math.ceil(restMsf / p.pace), TL = [p.landStart, p.landStart + yrs], gdvL = restMsf * p.landPx / 10 * (1 - cut), costL = restMsf * p.landPx / 10 * costRatio, ohL = gdvL * p.ohNew / 100, netL = (gdvL - costL - ohL) * (1 - t);
  let landV = netL * pvf(TL, p.r) * roll; if (p.landOff) landV = 0;
  const land = { k: 'land', name: 'Rest of Anant Raj Estate', msf: restMsf, gdv: gdvL, net: netL, yrs, TL, f: pvf(TL, p.r), v: landV + p.delhiPerAcre * R.delhiLandAcres + p.navyaCash, township: landV };
  const noi = RT.currentRent * p.rentMargin / 100, rentOp = { k: 'rentOp', name: 'Buildings earning rent', noi, v: noi / (p.cap / 100) };
  const addRent = RT.addCenter1 + ashokRent + (p.center2 ? RT.addCenter2 : 0), sf = newSf + (p.center2 ? 610000 : 0), capexN = sf * p.buildCost / 1e7, grossN = addRent * p.rentMargin / 100 / (p.capNew / 100) * Math.pow(1 + p.r / 100, -3);
  const rentNew = { k: 'rentNew', name: 'Rented buildings under construction', addRent, gross: grossN, capex: capexN * pvf([0, 3], p.r), v: (grossN - capexN * pvf([0, 3], p.r)) * roll };
  const D = dcDcf(p), dc = { k: 'dc', name: 'Data centres and cloud', ...D, v: p.dcValue != null ? p.dcValue : D.ev * roll };
  const cashG = B.cash + B.otherBank + B.depositsNonCurrent, cash = { k: 'cash', name: 'Net cash at 31-Mar-2026', cash: cashG, debt: B.borrowings, v: cashG - B.borrowings };
  const parts = [owed, gh1, pipe, land, rentOp, rentNew, dc, cash], nav = parts.reduce((s, x) => s + x.v, 0);
  return { p, parts, nav, navPs: nav / SH, by: Object.fromEntries(parts.map(x => [x.k, x])) };
}
const now = navOf(), BULL = { r: 11.5, cap: 7.5, capNew: 8, pace: 1.5, dcScale: 1.15, dcMargin: 73 }, BEAR = { r: 13.5, cap: 8.5, capNew: 9, priceCut: 10, dcScale: 0.8, dcMargin: 62 }, bullN = navOf(BULL), bearN = navOf(BEAR);
module.exports = { C, ASJ, SH, TAX, BASE, T, pvf, costRatio, namedMsf, restMsf, pipeGdv, ashokRent, dcRev3, dcDcf, navOf, now, BULL, BEAR, bullN, bearN };
if (require.main === module) {
  const n0 = v => Math.round(v).toLocaleString('en-IN');
  for (const [nm, n] of [['base', now], ['bull', bullN], ['bear', bearN]]) console.log(nm, n.parts.map(x => `${x.k} ${n0(x.v)} (${(x.v / SH).toFixed(0)})`).join(' | '), '| NAV', n0(n.nav), 'per share', n.navPs.toFixed(1));
  console.log('costRatio', costRatio.toFixed(3), 'named msf', namedMsf.toFixed(2), 'rest', restMsf.toFixed(2), 'pipe gdv', n0(pipeGdv), 'land gdv', n0(now.by.land.gdv), 'yrs', now.by.land.yrs, 'f', now.by.land.f.toFixed(3), 'ashok rent', ashokRent.toFixed(1));
  now.by.dc.rows.forEach(x => console.log(' ', x.fy, 'rev', n0(x.rev), 'ebitda', n0(x.ebitda), 'tax', n0(x.tax), 'capex', n0(x.capex), 'fcf', n0(x.fcf), 'pv', n0(x.pv)));
  console.log('  dc pv flows', n0(now.by.dc.pvFlows), 'tv', n0(now.by.dc.tv), 'pv tv', n0(now.by.dc.pvTv), 'ev', n0(now.by.dc.ev));
}
