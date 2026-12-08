// EIDPARRY: write the derived inputs into assumptions.json, then rebuild with src/model.js; repeat until "unchanged".
// Step 1: segments, other income, interest, capex from the operating build (EIDPARRY.build.js).
// Step 2: tax-plus-minorities rate = 1 - attributable profit (build) / the engine's consolidated PBT (last model build).
// Step 3: SOTP parts: Coromandel stake at the 30-Sep-2026 close, sugar multiple and holdco discount (EIDPARRY.val.js),
//         consumer products at book less the present value of losses to breakeven, the discount applied per case.
// Step 4: P/E cross-check multiple: EID's own one-year-forward P/E median since Apr-2021 on EPS before exceptional items.
// Usage: node tools/authoring/EIDPARRY.mult.js && node src/model.js EIDPARRY (repeat until unchanged).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'EIDPARRY', 'research', 'assumptions.json');
const MODEL = path.join(__dirname, '..', '..', 'data', 'models', 'EIDPARRY.json');
const Bd = require('./EIDPARRY.build');
const V = require('./EIDPARRY.val');
const r1 = v => Math.round(v * 10) / 10, r3 = v => Math.round(v * 1000) / 1000, n0 = v => Math.round(v).toLocaleString('en-IN');
const CIL_SH = 16.395558, CIL_PX = 1758.2, STAKE_V = Math.round(CIL_SH * CIL_PX);
const BOOK = { cpd: 96, nutra: 184, inv: 433 }, ND = 1207, PSRIPL = 65;

function cpdValue(delta) { // book less PV (12%) of losses from Oct-2026 until breakeven
  const ys = Bd.CPD.map(c => c.e + delta / 100 * c.rev);
  const cash = [ys[0] / 2, ys[1], ys[2]], t = [0.25, 1, 2];
  const pv = cash.reduce((s, x, i) => s + Math.min(0, x) / Math.pow(1.12, t[i]), 0);
  return { value: Math.round(BOOK.cpd + pv), pv: Math.round(pv), ys };
}
function syncMult() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as);
  const P = Bd.pnl(), C = Bd.CIL;
  const rows = { cil: C.sales.map((s, i) => ({ rev: s, e: C.ebitda[i] })), sugar: Bd.SUGAR, cpd: Bd.CPD, oth: Bd.OTH };
  for (const seg of as.segments) {
    let prev = seg.base;
    seg.growth = rows[seg.key].map(y => { const g = r3((y.rev / prev - 1) * 100); prev = y.rev; return g; });
    seg.marginPct = rows[seg.key].map(y => r3(y.e / y.rev * 100));
  }
  as.otherIncome = P.map(p => Math.round(p.oi)); as.interest = P.map(p => Math.round(p.int)); as.capex = P.map(p => Math.round(p.capex));
  const M = fs.existsSync(MODEL) ? JSON.parse(fs.readFileSync(MODEL, 'utf8')) : null;
  const F = M?.forecast?.F;
  if (F?.pbt) as.taxRate = P.map((p, i) => r1((1 - p.patAttr / F.pbt[i]) * 100));
  // SOTP
  const rev28 = (Bd.SUGAR[1].rev + Bd.SUGAR[2].rev) / 2, e28 = (Bd.SUGAR[1].e + Bd.SUGAR[2].e) / 2;
  const sc = as.scenarios, dS = { base: 0, bull: sc.bull.segments.sugar.marginDelta, bear: sc.bear.segments.sugar.marginDelta };
  const dC = { base: 0, bull: sc.bull.segments.cpd.marginDelta, bear: sc.bear.segments.cpd.marginDelta };
  const cpd = Object.fromEntries(['base', 'bull', 'bear'].map(k => [k, cpdValue(dC[k])]));
  const ltv = {}, disc = {};
  for (const k of ['base', 'bull', 'bear']) {
    const sugarV = V.MULT[k] * (e28 + dS[k] / 100 * rev28);
    ltv[k] = STAKE_V + sugarV + cpd[k].value + BOOK.nutra + BOOK.inv - ND - PSRIPL;
    disc[k] = -Math.round(V.DISC[k] / 100 * ltv[k]);
  }
  const { EV, fEv, anchor } = V, pc = x => `${x > 0 ? '+' : ''}${r1(x)}%`;
  const sugarNote = `No broker discloses a value for EID's sugar business, and EID has no traded history of it on its own, so the anchor is the sugar peers' own five-year history (house sugar peer set). Peer-median five-year EV/EBITDA (30-Sep-2021 to 30-Sep-2026): ${EV.map(r => `${r.name} ${r.med}x`).join(', ')}: median ${r1(anchor.med)}x; times (1 + the set's five-year EV/EBITDA move, ${pc(fEv * 100)}: ${EV.map(r => `${r.sym} ${pc(r.move)}`).join(', ')}) = ${r1(V.raw.base)}x, rounded to ${V.MULT.base}x. Bull ${V.MULT.bull}x (peer-median 75th percentile ${r1(anchor.p75)}x x factor), bear ${V.MULT.bear}x (25th percentile ${r1(anchor.p25)}x x factor). Applied to Sep-28E EBITDA (sugar, cogeneration and distillery; exceptional items sit below EBITDA).`;
  as.valuation.parts = [
    { name: 'Coromandel International: 55.58% stake at market', adj: { base: STAKE_V, bull: STAKE_V, bear: STAKE_V }, metricLabel: `16.40 cr shares x Rs1,758.20 (NSE close, 30-Sep-2026)`, note: '16,39,55,580 shares after selling 15,00,000 on 10-Mar-2026 at Rs1,991 (AR FY26). Held at market in every case; our own Coromandel target (Rs1,310) is a sensitivity.' },
    { name: 'Sugar, distillery & cogeneration (EID standalone)', seg: 'sugar', field: 'adjEbitda', year: 'Sep-28E', roll: ['FY28E', 'FY29E', 0.5], metricLabel: 'Sep-28E EBITDA (½ FY28E + ½ FY29E) x EV/EBITDA', multiple: { ...V.MULT }, note: sugarNote },
    { name: 'Consumer products: book less losses to breakeven', adj: { base: cpd.base.value, bull: cpd.bull.value, bear: cpd.bear.value }, metricLabel: `Segment net assets ~Rs${BOOK.cpd} cr (AR FY26 note 46) less PV of losses from Oct-2026 to breakeven (base Rs${-cpd.base.pv} cr, bull Rs${-cpd.bull.pv} cr, bear Rs${-cpd.bear.pv} cr)`, note: 'Loss-making start-up brand (FY26 result -Rs108.5 cr): valued at book less the losses still to come, not on a multiple.' },
    { name: 'Nutraceuticals (book)', adj: { base: BOOK.nutra, bull: BOOK.nutra, bear: BOOK.nutra }, metricLabel: 'Segment assets Rs270 cr less segment liabilities Rs86 cr (AR FY26 consolidated note 41)', note: 'Small (FY26 revenue Rs200 cr, EBITDA ~Rs27 cr): at book, ~7x FY26 EBITDA.' },
    { name: 'Indian Potash and other investments (book)', adj: { base: BOOK.inv, bull: BOOK.inv, bear: BOOK.inv }, metricLabel: 'Indian Potash 12.11 lakh shares Rs400 cr at fair value (half held for sale) + other unlisted holdings and Parry Infrastructure ~Rs33 cr', note: 'EID consolidated investments less Coromandel\'s at Mar-26.' },
    { name: 'Kakinada refinery (PSRIPL): nil', adj: { base: 0, bull: 0, bear: 0 }, metricLabel: 'Closed 31-Mar-2026; accounts on a realisable basis; SEZ land and plant sale not yet priced', note: 'Any sale proceeds are upside.' },
    { name: 'Less: net debt outside Coromandel (Mar-26)', adj: { base: -ND, bull: -ND, bear: -ND }, metricLabel: 'EID consolidated borrowings Rs3,528 cr - cash Rs1,309 cr, less Coromandel\'s (Rs1,506 cr - Rs494 cr)', note: 'Includes the refinery\'s bank debt that EID settled in Q1FY27 (Rs610 cr equity + Rs55 cr loan). Standalone gross debt ~Rs1,130 cr at Jun-26 (Q1FY27 call).' },
    { name: 'Less: remaining refinery support commitment', adj: { base: -PSRIPL, bull: -PSRIPL, bear: -PSRIPL }, metricLabel: 'Rs65 cr of the Rs130 cr committed to PSRIPL still to be paid "as needed" (Q1FY27 call)', note: 'Closure costs and creditors.' },
    { name: 'Less: holding-company discount', adj: disc, metricLabel: `Discount x look-through value (base ${V.DISC.base}%, bull ${V.DISC.bull}%, bear ${V.DISC.bear}%)`, note: 'Median / 25th / 75th percentile of EID\'s own discount at 21 quarter-ends since Jun-2021 (see Valuation).' },
  ];
  const methods = [{ key: 'sotp', name: 'Sum of the parts', method: 'sotp', role: 'primary', why: 'No broker that discloses a method was found in the two years to 30-Sep-2026 (coverage is thin and mostly technical); the last fundamental notes we could read (Axis Direct, 2017) used a sum of the parts with Coromandel at a holding-company discount. Over 90% of the look-through value is one listed stake, so a sum of the parts less EID\'s own historical discount is the natural frame; a thin-coverage P/E default would just re-price Coromandel through EID\'s consolidated EPS.' }];
  if (F?.eps) {
    const pe = V.peHistory(M);
    as._peHist = { reported: pe.reported, preExc: pe.preExc, all: pe.all, trough: pe.trough, p25: r1(pe.p25), p75: r1(pe.p75), n: pe.n };
    methods.push({ key: 'pe', name: 'P/E on consolidated EPS', method: 'pe', role: 'cross-check', year: 'Sep-28E', roll: ['FY28E', 'FY29E', 0.5], multiple: { base: pe.preExc, bull: r1(pe.p75), bear: r1(pe.p25) },
      why: `Relative cross-check. EID's own one-year-forward P/E median since Apr-2021 on EPS before exceptional items (FY25 +Rs583 cr and FY26 -Rs208 cr after tax are material): ${pe.preExc}x (reported EPS: ${pe.reported}x; trough years left out: ${pe.trough.length ? pe.trough.join(', ') : 'none'}). No sugar factor: EID's consolidated EPS is ~95% Coromandel. Bull/bear = 75th/25th percentile.` });
  }
  as.valuation.blend.methods = methods;
  as._derived = { stakeValue: STAKE_V, e28: r1(e28), rev28: r1(rev28), ltv: Object.fromEntries(Object.entries(ltv).map(([k, v]) => [k, Math.round(v)])), disc: V.DISC, mult: V.MULT, cpd: Object.fromEntries(Object.entries(cpd).map(([k, v]) => [k, v.value])) };
  const after = JSON.stringify(as);
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(before === after ? 'EIDPARRY.mult: unchanged.' : `EIDPARRY.mult: updated. tax ${JSON.stringify(as.taxRate)} LTV ${JSON.stringify(as._derived.ltv)} disc ${JSON.stringify(disc)}. Re-run node src/model.js EIDPARRY, then this script again.`);
}
module.exports = { syncMult, cpdValue, STAKE_V, BOOK, ND, PSRIPL, CIL_SH, CIL_PX };
if (require.main === module) syncMult();
