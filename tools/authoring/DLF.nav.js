// DLF: net asset value (NAV) cross-check, built the way the street builds it, on company figures at 30-Jun-2026.
// Inputs: data/raw/DLF/research/company.json (Q1FY27 presentation) and assumptions.json (DCCDL EBITDA forecast).
// One function, navOf(options): every sensitivity row changes one option and recomputes. Rs crore unless stated.
//   Timing = years from now over which each group's cash is assumed to arrive, evenly (pvf = average discount factor).
//   Sold homes:    cash now + [receivables - cost to complete - overheads - tax on the margin not yet booked] over 4 years.
//   Unsold stock:  management's surplus (net of marketing) - overheads - tax on its margin, over 5 years.
//   Pipeline:      sales value x gross margin (FY26 embedded level, 45%) - selling and overhead cost - tax, over years 1-8.
//   Land:          137 msf outside the pipeline, by location, at the per-sq-ft prices of launched products in the same
//                  category and their margins, developed at the recent launch pace (13 msf launched in FY25-FY26 = 6.5 msf
//                  a year) once the 25 msf pipeline is done (four years): cash over years 5 to 5 + 137/pace.
//   Rental (own):  operational assets at the disclosed gross asset value; Atrium Place at GAV less its net debt, x 67%.
//   DCCDL:         Sep-28E EBITDA / cap rate - net debt, x 66.67% (C&W gross asset value as a sensitivity).
//   Not counted: annuity development potential (60 msf), hotels and clubs (EBITDA not disclosed), any premium.
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'DLF', 'research');
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8')), ASJ = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const SH = 247.5311706, TAX = 25.168;
const BASE = { r: 12.5, ohSold: 5, ohNew: 8, mPipe: 45, mLux: 40, mSuper: 60, cap: 7.75, pace: 6.5, priceCut: 0, landPs: null, dccdlGav: false, landOff: false };
const T = { sold: [0, 4], unsold: [0, 5], pipe: [1, 8] };
const pvf = ([a, b], r) => { let s = 0; for (let k = a; k < b; k++) s += Math.pow(1 + r / 100, -(k + 0.5)); return s / (b - a); };
const i1 = C.surplus.dates.indexOf('2026-06-30'), SU = Object.fromEntries(Object.entries(C.surplus).filter(([, v]) => Array.isArray(v)).map(([k, v]) => [k, v[i1]]));
const PL = C.pipeline, prow = n => PL.rows.find(x => x[0] === n), perSf = (cr, msf) => cr / msf * 10; // Rs per sq ft
// Category prices from the launch-plan table: launched super-luxury and luxury, luxury still to launch, premium
const PX = { superLux: perSf(prow('Super-luxury')[4], prow('Super-luxury')[3]), luxLaunched: perSf(prow('Luxury')[4], prow('Luxury')[3]), luxToLaunch: perSf(prow('Luxury')[6], prow('Luxury')[5]), premium: perSf(prow('Premium')[4], prow('Premium')[3]) };
const LAND = [['DLF 5, Gurugram', 20, PX.superLux, 'mSuper', 'Super-luxury launched (The Dahlias)'], ['DLF City+, Gurugram', 6, PX.luxToLaunch, 'mLux', 'Luxury to be launched'], ['New Gurugram', 71, PX.luxLaunched, 'mLux', 'Luxury launched (Privana)'],
  ['North (ex-Gurugram)', 21, PX.premium, 'mLux', 'Premium launched'], ['Metros', 20, PX.luxToLaunch, 'mLux', 'Luxury to be launched (Westpark, Mumbai is similar)']];
const LAND_MSF = LAND.reduce((s, x) => s + x[1], 0), PIPE_GDV = PL.total[5], PIPE_MSF = PL.total[4];
const G = C.rental.gav, RQ = C.rental.q1fy27, DQ = C.dccdl.q1fy27, OB = ASJ.oiBuild;
const dccdlEbitdaSep28 = (OB.dccdlEbitda[1] + OB.dccdlEbitda[2]) / 2;

function navOf(o = {}) {
  const p = { ...BASE, ...o }, t = TAX / 100, cut = p.priceCut / 100;
  // 1 sold
  const ohS = SU.receivables * p.ohSold / 100, taxS = t * (SU.residualMarginSold - ohS), netS = SU.netReceivables - ohS - taxS, fS = pvf(T.sold, p.r);
  const sold = { k: 'sold', name: 'Homes already sold', gross: SU.cash + SU.netReceivables, oh: ohS, tax: taxS, net: netS, f: fS, v: SU.cash + netS * fS, cash: SU.cash };
  // 2 unsold (a price cut hits the surplus and the margin one for one; sales value ~ surplus / 0.96, Dec-2025 ratio)
  const uCut = cut * SU.unsoldSurplus / 0.96, uSur = SU.unsoldSurplus - uCut, uMar = SU.unsoldMargin - uCut, ohU = uSur * p.ohSold / 100, taxU = t * (uMar - ohU), fU = pvf(T.unsold, p.r);
  const unsold = { k: 'unsold', name: 'Launched, unsold stock', gross: uSur, oh: ohU, tax: taxU, net: uSur - ohU - taxU, f: fU, v: (uSur - ohU - taxU) * fU };
  // 3 pipeline
  const gdvP = PIPE_GDV * (1 - cut), marP = PIPE_GDV * p.mPipe / 100 - PIPE_GDV * cut, ohP = gdvP * p.ohNew / 100, netP = (marP - ohP) * (1 - t), fP = pvf(T.pipe, p.r);
  const pipe = { k: 'pipe', name: 'Launch pipeline', gdv: gdvP, gross: marP, oh: ohP, tax: (marP - ohP) * t, net: netP, f: fP, v: netP * fP };
  // 4 land
  const yrs = Math.ceil(LAND_MSF / p.pace), TL = [5, 5 + yrs], fL = pvf(TL, p.r);
  const rows = LAND.map(([loc, msf, px, mk, basis]) => { const gdv = msf * px / 10 * (1 - cut), mar = msf * px / 10 * (p[mk] / 100 - cut), oh = gdv * p.ohNew / 100, net = (mar - oh) * (1 - t); return { loc, msf, px, m: p[mk], basis, gdv, mar, net, pv: net * fL }; });
  let landV = rows.reduce((s, x) => s + x.pv, 0); if (p.landPs != null) landV = p.landPs * SH; if (p.landOff) landV = 0;
  const land = { k: 'land', name: 'Land outside the pipeline', gdv: rows.reduce((s, x) => s + x.gdv, 0), net: rows.reduce((s, x) => s + x.net, 0), f: fL, yrs, TL, rows, v: landV, perSf: landV / LAND_MSF * 10 };
  // 5 own rental, 6 DCCDL
  const ownV = G.officeNonSezDlf + G.retailDlf + 0.67 * (G.atrium - RQ.netDebt[2]);
  const own = { k: 'own', name: 'Own rental assets and 67% of Atrium Place', v: ownV };
  const ev = p.dccdlGav ? G.dccdlTotalInclDevelopment : dccdlEbitdaSep28 / (p.cap / 100), dV = (ev - DQ.netDebt) * 2 / 3;
  const dccdl = { k: 'dccdl', name: 'DCCDL, 66.67%', ev, netDebt: DQ.netDebt, equity: ev - DQ.netDebt, v: dV, ebitda: dccdlEbitdaSep28 };
  const parts = [sold, unsold, pipe, land, own, dccdl], nav = parts.reduce((s, x) => s + x.v, 0);
  return { p, parts, nav, navPs: nav / SH, by: Object.fromEntries(parts.map(x => [x.k, x])) };
}
const now = navOf(), BULL = { r: 11, cap: 7.25, pace: 13 }, BEAR = { r: 13.5, cap: 8.5, priceCut: 10 }, bullN = navOf(BULL), bearN = navOf(BEAR);
const exLand = now.nav - now.by.land.v;
module.exports = { C, ASJ, SH, TAX, BASE, T, pvf, SU, PX, LAND, LAND_MSF, PIPE_GDV, PIPE_MSF, dccdlEbitdaSep28, navOf, now, BULL, BEAR, bullN, bearN, exLand };
if (require.main === module) {
  const n0 = v => Math.round(v).toLocaleString('en-IN');
  for (const [nm, n] of [['base', now], ['bull', bullN], ['bear', bearN]]) console.log(nm, n.parts.map(x => `${x.k} ${n0(x.v)} (${(x.v / SH).toFixed(0)})`).join(' | '), '| NAV', n0(n.nav), 'per share', n.navPs.toFixed(1));
  console.log('PX', JSON.stringify(PX, (q, v) => (typeof v === 'number' ? Math.round(v) : v)), 'land rows', now.by.land.rows.map(r => `${r.loc} gdv ${n0(r.gdv)} pv ${n0(r.pv)}`).join(' | '), 'yrs', now.by.land.yrs, 'f', now.by.land.f.toFixed(3), 'per sf', Math.round(now.by.land.perSf));
  console.log('sold', JSON.stringify(now.by.sold, (q, v) => (typeof v === 'number' ? Math.round(v * 100) / 100 : v)), '\npipe', JSON.stringify(now.by.pipe, (q, v) => (typeof v === 'number' ? Math.round(v * 100) / 100 : v)));
}
