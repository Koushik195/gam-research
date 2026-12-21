// IRB: sum of the parts as an "adjusted book" (cross-check only; method note at the top of IRB.ctx.js).
// Start from audited net worth at 31-Mar-2026 and re-mark only the pieces for which a dated, outside mark exists:
//   (1) Private InvIT, 51%: 598,039,840 units x the valuer's NAV per unit at 30-Jun-2026 (Rs326, Q1FY27 presentation)
//       against the carrying value of investments in joint ventures (Rs17,829.86 cr, AR FY26 note 5/44).
//   (2) Public InvIT: 212,400,000 units x the last weekly close before 30-Sep-2026 (Rs64.62 on 25-Sep-2026, Screener;
//       the exchange closes file has no InvIT units), less 20% (PLAYBOOK 7c), against the carrying value
//       (Rs1,280.71 cr = quoted investments Rs1,461.91 cr less current investments Rs181.20 cr).
//   (3) Construction and O&M arm: Sep-28E segment EBITDA less depreciation, taxed at 25.17%, x 15 (Anand Rathi, 31-Jul-2026:
//       15x FY28E EPS; broker-anchored segment multiple as in SWIGGY/ETERNAL because the segment has no trading history),
//       against segment net assets (Rs3,374.89 cr less Rs903.72 cr, AR FY26 note 39).
//   (4) Receivable from the Private InvIT (Rs4,131.80 cr, rests on claims): kept at book in the base.
// NOT re-marked (no dated inputs): Mumbai-Pune (ends Apr-2030), Ahmedabad-Vadodara (NHAI premium schedule not found), the two
// hybrid-annuity roads, the airport and real estate. They stay at book, net of all debt and NHAI premium.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IRB.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'IRB', 'research', 'company.json'), 'utf8'));
const INV = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'IRBINVIT', 'screener.json'), 'utf8'));
const B = C.balance26, F = M.forecast.F, SH = 1207.8, ASOF = '2026-09-30', TAX = 25.17;
const invPx = INV.charts.price.Price.filter(([d, p]) => d <= ASOF && p != null).at(-1); // [date, price]
const NW = B.equity, NAVU = C.q1fy27.privateNavPerUnit, UNITS_T = B.trustUnits / 1e7, UNITS_P = B.publicInvitUnits / 1e7; // crore units
const CARRY_T = B.investJv, CARRY_P = B.quotedInvestments - B.investCurrent, RECV = B.receivableFromTrust;
const consNetAssets = C.segments26.segmentAssets.construction - 903.72, consDep = 55;
const consEbitda = (F.seg.cons.adjEbitda[1] + F.seg.cons.adjEbitda[2]) / 2, consPat = (consEbitda - consDep) * (1 - TAX / 100);
const BASE = { navF: 1, hair: 20, pe: 15, recvCut: 0 }, BULL = { navF: 1.06, hair: 0, pe: 17.5, recvCut: 0 }, BEAR = { navF: 0.8, hair: 20, pe: null, recvCut: 50 };

function navOf(o = {}) {
  const a = { ...BASE, ...o };
  const trust = UNITS_T * NAVU * a.navF, pub = UNITS_P * invPx[1] * (1 - a.hair / 100), cons = a.pe == null ? consNetAssets : consPat * a.pe;
  const parts = [
    { key: 'nw', v: NW }, { key: 'trust', v: trust - CARRY_T, gross: trust, carry: CARRY_T }, { key: 'pub', v: pub - CARRY_P, gross: pub, carry: CARRY_P },
    { key: 'cons', v: cons - consNetAssets, gross: cons, carry: consNetAssets }, { key: 'recv', v: -RECV * a.recvCut / 100, gross: RECV * (1 - a.recvCut / 100), carry: RECV },
  ];
  const nav = parts.reduce((s, p) => s + p.v, 0);
  return { parts, by: Object.fromEntries(parts.map(p => [p.key, p])), nav, navPs: nav / SH, a };
}
const now = navOf(), bullN = navOf(BULL), bearN = navOf(BEAR);
// What is left at book: everything except the trust units, the receivable and the construction arm
const restBook = NW - CARRY_T - CARRY_P - RECV - consNetAssets;

module.exports = { navOf, now, bullN, bearN, BASE, BULL, BEAR, SH, TAX, invPx, NAVU, UNITS_T, UNITS_P, CARRY_T, CARRY_P, RECV, NW, consNetAssets, consDep, consEbitda, consPat, restBook };
if (require.main === module) {
  const n0 = v => Math.round(v).toLocaleString('en-IN');
  for (const [nm, n] of [['base', now], ['bull', bullN], ['bear', bearN]]) console.log(nm, n.parts.map(p => `${p.key} ${n0(p.v)}`).join(' | '), '=> NAV', n0(n.nav), 'per share', n.navPs.toFixed(2));
  console.log('InvIT price', invPx, 'cons PAT', consPat.toFixed(1), 'cons net assets', n0(consNetAssets), 'rest at book', n0(restBook), (restBook / SH).toFixed(2));
}
