// SOBHA: net asset value (NAV) cross-check, built the way the street builds it, on company figures at 30-Jun-2026.
// Inputs: data/raw/SOBHA/research/company.json (Q1FY27 presentation, p.16-18 and 28; FY26 annual report).
// One function, navOf(options): every sensitivity row changes one option and recomputes. Rs crore, Sobha's share.
//   Timing = years from now over which each group's cash is assumed to arrive, evenly (pvf = average discount factor).
//   Homes launched:  management's "marginal cash flow" from completed and ongoing projects (receivables on sold homes +
//                    value of unsold stock - cost to finish; Sobha's share, after payments to joint-development partners)
//                    - overheads (5% of receivables on sold homes, 8% of unsold stock value: selling cost is still to be
//                    spent on the unsold part) - tax on the margin not yet booked, over 5 years.
//                    Margin not yet booked = 30% (management's project-level margin on the backlog) x (revenue not yet
//                    recognised + unsold stock value).
//   Forthcoming:     management's marginal cash flow from the 17 forthcoming projects (20.77 msf) - selling and overhead
//                    cost (8% of Sobha's share of sale value) - tax, over years 1-8.
//   Subsequent:      16.17 msf on 197 acres with no management cash-flow figure: priced at the forthcoming projects' sale
//                    value per sq ft and marginal-cash-flow ratio, Sobha's share 77.3%, same costs and tax, years 3-10.
//   Other land:      1,749 acres "under various stages of consolidation, monetization and self use". Developed after the
//                    present pipeline (from year 8) at 7 msf a year (the company's ten-year delivery rate), 1.5x floor
//                    area (Emkay's assumption) = 114 msf, priced at the plotted-development price of Sacred Grove
//                    (Rs250 cr for 0.625 msf = Rs4,000 a sq ft; the land is mostly outside the cities), the forthcoming
//                    projects' margin, same costs and tax. NOT a broker land value (shown as sensitivity rows).
//   Rent:            annualised Q1FY27 net operating income / cap rate (brokers: 8% and 8.5%).
//   Contracts and manufacturing: EV/EBITDA on FY26 segment EBITDA (Motilal Oswal 10x FY27E; Emkay nil; base 5x).
//   Net cash:        cash less gross debt at 30-Jun-2026 (company definition).
//   Not counted: land bought after 30-Jun-2026, any premium.
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SOBHA', 'research');
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SH = 10.6953834, TAX = 25.168;
const BASE = { r: 12.5, ohSold: 5, ohNew: 8, cap: 8.25, margin: 30, far: 1.5, pace: 7, landStart: 8, landPxCut: 0, cmX: 5, priceCut: 0, landPs: null, landOff: false, subOff: false, prem: 0 };
const T = { launched: [0, 5], forth: [1, 8], sub: [3, 10] };
const pvf = ([a, b], r) => { let s = 0; for (let k = a; k < b; k++) s += Math.pow(1 + r / 100, -(k + 0.5)); return s / (b - a); };
const P = C.projects, Q = C.q1fy27, TOT = P.total, FO = P.forthcoming, SU = P.subsequent, L0 = C.q1fy27.launches[2];
const gdvFo = FO.gdv * FO.sobhaSharePct / 100, mFo = FO.marginal / gdvFo, pxFo = FO.gdv / FO.msf * 10; // Rs per sq ft, whole project
const LAND_PX = L0[2] / L0[1] * 10, cmEbitda = C.fy26.segResultCm + C.fy26.segDepCm, noi = Q.rentalNoi * 4;

function navOf(o = {}) {
  const p = { ...BASE, ...o }, t = TAX / 100, cut = p.priceCut / 100;
  // 1 homes launched (a price cut hits unsold stock only; sold homes are contracted)
  const stockCut = TOT.unsoldValue * cut, grossL = TOT.marginal - stockCut, ohL = TOT.receivables * p.ohSold / 100 + (TOT.unsoldValue - stockCut) * p.ohNew / 100;
  const marL = p.margin / 100 * (Q.unrecognisedRevenue + TOT.unsoldValue) - stockCut, taxL = t * Math.max(0, marL - ohL), netL = grossL - ohL - taxL, fL = pvf(T.launched, p.r);
  const launched = { k: 'launched', name: 'Homes launched', gross: grossL, oh: ohL, margin: marL, tax: taxL, net: netL, f: fL, v: netL * fL * (1 + p.prem / 100) };
  // 2 forthcoming projects
  const gF = gdvFo * (1 - cut), grossF = FO.marginal - gdvFo * cut, ohF = gF * p.ohNew / 100, taxF = t * Math.max(0, grossF - ohF), netF = grossF - ohF - taxF, fF = pvf(T.forth, p.r);
  const forth = { k: 'forth', name: 'Forthcoming projects', gdv: gF, gross: grossF, oh: ohF, tax: taxF, net: netF, f: fF, v: netF * fF * (1 + p.prem / 100) };
  // 3 subsequent projects
  const gS0 = SU.msf * pxFo / 10 * SU.sobhaSharePct / 100, gS = gS0 * (1 - cut), grossS = gS0 * (mFo - cut), ohS = gS * p.ohNew / 100, taxS = t * Math.max(0, grossS - ohS), netS = grossS - ohS - taxS, fS = pvf(T.sub, p.r);
  const sub = { k: 'sub', name: 'Subsequent projects', gdv: gS, gross: grossS, oh: ohS, tax: taxS, net: netS, f: fS, v: p.subOff ? 0 : netS * fS * (1 + p.prem / 100) };
  // 4 other land
  const msf = P.otherLandAcres * 43560 * p.far / 1e6, yrs = Math.ceil(msf / p.pace), TL = [p.landStart, p.landStart + yrs], fLd = pvf(TL, p.r), px = LAND_PX * (1 - p.landPxCut / 100);
  const gLd0 = msf * px / 10, gLd = gLd0 * (1 - cut), grossLd = gLd0 * (mFo - cut), ohLd = gLd * p.ohNew / 100, netLd = (grossLd - ohLd) * (1 - t);
  let landV = netLd * fLd; if (p.landPs != null) landV = p.landPs * SH; if (p.landOff) landV = 0;
  const land = { k: 'land', name: 'Other land', msf, px, gdv: gLd, gross: grossLd, net: netLd, f: fLd, yrs, TL, v: landV, perAcre: landV / P.otherLandAcres };
  // 5 rent, 6 contracts and manufacturing, 7 net cash
  const rent = { k: 'rent', name: 'Rented buildings', noi, cap: p.cap, v: noi / (p.cap / 100) };
  const cm = { k: 'cm', name: 'Contracts and manufacturing', ebitda: cmEbitda, x: p.cmX, v: cmEbitda * p.cmX };
  const cash = { k: 'cash', name: 'Net cash', v: Q.netCash };
  const parts = [launched, forth, sub, land, rent, cm, cash], nav = parts.reduce((s, x) => s + x.v, 0);
  return { p, parts, nav, navPs: nav / SH, by: Object.fromEntries(parts.map(x => [x.k, x])) };
}
const now = navOf(), BULL = { r: 11.3, cap: 8, pace: 10, cmX: 10 }, BEAR = { r: 13.5, cap: 8.5, priceCut: 10, cmX: 0 }, bullN = navOf(BULL), bearN = navOf(BEAR);
const exLand = now.nav - now.by.land.v;
module.exports = { C, SH, TAX, BASE, T, pvf, LAND_PX, gdvFo, mFo, pxFo, cmEbitda, noi, navOf, now, BULL, BEAR, bullN, bearN, exLand };
if (require.main === module) {
  const n0 = v => Math.round(v).toLocaleString('en-IN');
  for (const [nm, n] of [['base', now], ['bull', bullN], ['bear', bearN]]) console.log(nm, n.parts.map(x => `${x.k} ${n0(x.v)} (${(x.v / SH).toFixed(0)})`).join(' | '), '| NAV', n0(n.nav), 'per share', n.navPs.toFixed(1));
  console.log('land px', Math.round(LAND_PX), 'msf', now.by.land.msf.toFixed(1), 'gdv', n0(now.by.land.gdv), 'yrs', now.by.land.yrs, 'f', now.by.land.f.toFixed(3), 'per acre', now.by.land.perAcre.toFixed(2), '| mFo', mFo.toFixed(3), 'pxFo', Math.round(pxFo), 'gdvFo', n0(gdvFo));
  for (const k of ['launched', 'forth', 'sub']) console.log(k, JSON.stringify(now.by[k], (q, v) => (typeof v === 'number' ? Math.round(v * 100) / 100 : v)));
}
