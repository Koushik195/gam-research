// ABREL: net asset value (NAV) cross-check, built the way the street builds it, on company figures at 30-Jun-2026 adjusted
// for the paper sale that closed on 1-Aug-2026. Inputs: data/raw/ABREL/research/company.json. Rs crore unless stated.
// One function, navOf(options): every sensitivity row changes one option and recomputes.
//   Timing = years from now over which each group's cash is assumed to arrive, evenly (pvf = average discount factor).
//   1 Launched projects: management's "surplus cash flow potential" (money still to collect + unsold stock - cost to finish,
//       partner payouts already inside the cost), less selling cost on the unsold stock, less Mitsubishi's 49% of Birla
//       Evara (pro rata to sales value), less tax, over five years.
//   2 Worli land not yet launched (Niyaara tower C, the new plot, Worli West; own mill land): sales value x margin after
//       overheads (35%; management guides above 40% for Niyaara before overheads), less tax; tower C over years 1-5, the
//       rest over years 3-9.
//   3 Other projects not yet launched: the company's economic share of sales value x 25% (management guides 25-30%), less
//       tax; FY27 launches over years 1-6, later ones and Vashi over years 2-8.
//   4 Leased offices (Birla Aurora, Birla Centurion): Q1FY27 net leasing income x 4 at a cap rate.
//   5 Planned Worli office tower (1.3 msf): management's Rs800 cr of stabilised rent x 90% / 8% cap rate at the start of
//       FY32, discounted 5.5 years, less the present value of our Rs2,000 cr cost estimate over years 1-4. No tax taken
//       (a held asset); nothing built yet, so it is a separate sensitivity row.
//   6 Net debt at 30-Jun-2026 less the sale price of the paper business plus our estimate of tax on the gain; less the
//       present value of the Rs200 cr deposit repayable to Grasim in early 2033.
//   Not counted: land at Talegaon, Kalyan and elsewhere outside the project list (brokers: Rs450 cr to Rs3,251 cr), the
//   Century Bhavan plot, the Century Rayon plant after Grasim's term ends in 2033, new projects not yet signed, any premium.
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ABREL', 'research');
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8')), ASJ = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const SH = 11.169568, TAX = 25.168;
const BASE = { r: 12.5, ohUnsold: 7, mWorli: 35, mOther: 25, cap: 7.75, officeCap: 8, officeNoi: 90, priceCut: 0, officeOff: false, landPs: 0, pipeOff: false };
const T = { launched: [0, 5], towerC: [1, 6], worli: [3, 10], fy27: [1, 7], later: [2, 9] };
const pvf = ([a, b], r) => { let s = 0; for (let k = a; k < b; k++) s += Math.pow(1 + r / 100, -(k + 0.5)); return s / (b - a); };
const SU = Object.fromEntries(Object.entries(C.surplus).filter(([, v]) => Array.isArray(v)).map(([k, v]) => [k, v[v.length - 1]]));
const PR = C.pipeline.rows.map(([name, city, share, gdv, msf, when, tag]) => ({ name, city, share, gdv, msf, when, tag, own: gdv * share / 100, fy27: /^FY27/.test(when) }));
const WORLI = PR.filter(x => x.tag === 'worli'), OTHER = PR.filter(x => x.tag === 'other');
const sum = (a, f) => a.reduce((s, x) => s + f(x), 0);
const GDV = { worli: sum(WORLI, x => x.own), towerC: sum(WORLI.filter(x => x.fy27), x => x.own), other: sum(OTHER, x => x.own), otherFy27: sum(OTHER.filter(x => x.fy27), x => x.own) };
const OB = ASJ.oiBuild, gainTax = OB.paperGain[0] * OB.gainTaxRate / 100, depositYears = 6.33;
const rentNow = C.rental.netLeasingQ1 * 4;

function navOf(o = {}) {
  const p = { ...BASE, ...o }, t = TAX / 100, cut = p.priceCut / 100;
  // 1 launched
  const unsold = SU.unsold * (1 - cut), gross = SU.surplus - SU.unsold * cut, oh = unsold * p.ohUnsold / 100, partner = (gross - oh) * C.surplus.evaraShareOfLaunchedGdvPct / 100, pre = gross - oh - partner, fL = pvf(T.launched, p.r);
  const launched = { k: 'launched', name: 'Launched projects', gross, oh, partner, tax: pre * t, net: pre * (1 - t), f: fL, v: pre * (1 - t) * fL };
  // 2 Worli, 3 other pipeline
  const grp = (rows, m, tA, tB) => rows.map(x => { const net = x.own * (m / 100 - cut) * (1 - t), f = pvf(x.fy27 ? tA : tB, p.r); return { ...x, net, f, pv: net * f }; });
  const wR = grp(WORLI, p.mWorli, T.towerC, T.worli), oR = grp(OTHER, p.mOther, T.fy27, T.later);
  const worli = { k: 'worli', name: 'Worli land not yet launched', gdv: GDV.worli, rows: wR, net: sum(wR, x => x.net), v: p.pipeOff ? 0 : sum(wR, x => x.pv) };
  const other = { k: 'other', name: 'Other projects not yet launched', gdv: GDV.other, rows: oR, net: sum(oR, x => x.net), v: p.pipeOff ? 0 : sum(oR, x => x.pv) };
  // 4 leased offices, 5 planned office tower
  const rental = { k: 'rental', name: 'Leased offices', noi: rentNow, v: rentNow / (p.cap / 100) };
  const OF = C.office, ev = OF.rentStabilised * p.officeNoi / 100 / (p.officeCap / 100), dEv = Math.pow(1 + p.r / 100, -5.5), capexPv = OF.capexEstimate * pvf([1, 5], p.r);
  const office = { k: 'office', name: 'Planned Worli office tower', ev, pvEv: ev * dEv, capexPv, v: p.officeOff ? 0 : ev * dEv - capexPv };
  // 6 net debt and deposit
  const nd = C.q1fy27.netDebt - C.paperSale.price + gainTax, dep = C.debt.grasimDeposit * Math.pow(1 + p.r / 100, -depositYears);
  const debt = { k: 'debt', name: 'Net debt after the paper sale, and the Grasim deposit', netDebt: nd, deposit: dep, gainTax, v: -(nd + dep) };
  const land = { k: 'land', name: 'Other land', v: p.landPs * SH };
  const parts = [launched, worli, other, rental, office, debt], nav = sum(parts, x => x.v) + land.v;
  return { p, parts, land, nav, navPs: nav / SH, by: Object.fromEntries(parts.map(x => [x.k, x])) };
}
const now = navOf(), BULL = { r: 11, cap: 7.25, mWorli: 40, mOther: 28 }, BEAR = { r: 13.5, cap: 8.5, priceCut: 10 }, bullN = navOf(BULL), bearN = navOf(BEAR);
module.exports = { C, ASJ, SH, TAX, BASE, T, pvf, SU, PR, WORLI, OTHER, GDV, gainTax, rentNow, navOf, now, BULL, BEAR, bullN, bearN };
if (require.main === module) {
  const n0 = v => Math.round(v).toLocaleString('en-IN');
  for (const [nm, n] of [['base', now], ['bull', bullN], ['bear', bearN]]) console.log(nm, n.parts.map(x => `${x.k} ${n0(x.v)} (${(x.v / SH).toFixed(0)})`).join(' | '), '| NAV', n0(n.nav), 'per share', n.navPs.toFixed(1));
  console.log('GDV own share', JSON.stringify(GDV, (q, v) => (typeof v === 'number' ? Math.round(v) : v)), 'launched', JSON.stringify(now.by.launched, (q, v) => (typeof v === 'number' ? Math.round(v * 100) / 100 : v)));
  console.log('office', JSON.stringify(now.by.office, (q, v) => (typeof v === 'number' ? Math.round(v) : v)), 'debt', JSON.stringify(now.by.debt, (q, v) => (typeof v === 'number' ? Math.round(v) : v)), 'rent', rentNow);
}
