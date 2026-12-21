// Nava Ltd: forecast builds → data/raw/NAVA/research/assumptions.json (as of 30-Sep-2026, Q1FY27 basis).
// Every engine input is built here from sourced parts (company.json / segments.json) and dated assumptions, so the
// arrays in assumptions.json can be traced. Multiples are written afterwards by NAVA.val.js (from NAVA.mult.js).
// Four segments (engine driver = revenue, ₹ cr; margin = EBITDA before other income, ex-ECL):
//   zam  Zambia, 100% (65% owned): Maamba Phase I (300 MW + mine), Phase II (300 MW, from Q2FY28), solar (100 MW, from Oct-26)
//   inp  India power (414 MW) + O&M/project services to MEL + corporate (the residual; FY26 ₹409.8 cr)
//   fap  Ferro alloys; oth  agribusiness (avocado; sugar from Q4FY28) and healthcare, valued at cost in the SOTP
// Tax line = tax + ZCCM-IH's 35% of Zambian profit (the engine has no minority line; as TORNTPOWER/ADANIGREEN).
// Usage: node tools/authoring/NAVA.build.js   (keeps any multiples/notes already written by NAVA.val.js)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'NAVA', 'research');
const FILE = path.join(RD, 'assumptions.json');
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8')).annual;
const A26 = SG.find(a => a.fy === 'FY26');
const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100, r4 = x => Math.round(x * 1e4) / 1e4;
const Y = ['FY27E', 'FY28E', 'FY29E'];
const FX = [95.5, 97.0, 98.5]; // ₹/US$ average: 30-Sep-2026 close ~95.8, Q1FY27 ~94.9; ~1.5% a year after
const B = {
  fx: FX,
  p1: { revUsd: [252, 256, 260], margin: [48, 48, 48] },   // FY26 op. revenue US$247.5 m (+1.6% tariff indexation a year); CFO: 45-50% sustainable margin
  p2: { fullRevUsd: 190, share: [0, 0.5, 1], margin: 40, cod: [0, 0.6, 1] }, // US$180-200 m guided; units ~Jun/Sep-2027 (call 14-Aug-2026)
  solar: { fullRevUsd: 21, share: [0.5, 1, 1], margin: 85 },  // US$20-22 m guided; commissioning by end-Sep-2026
  inp: { rev: [1000, 1010, 1020], eb: [450, 460, 470] },     // FY26 ₹909 cr / ₹410 cr; Q1FY27 PLF 85% vs 87%; Odisha IPP full year; Singareni coal cut
  fap: { rev: [1250, 1350, 1420], margin: [5.2, 5.2, 5.3] },  // FY26 ₹1,192 cr at 3.4%; FY23-FY26 average ~4%; Q1FY27 export realisations +₹3,200/t
  oth: { rev: [25, 47, 431], eb: [0, 0, 45] },                // avocado 1,200 / 2,500 / 5,000 t at ~US$1.75/kg; sugar 60% of US$57.5 m in FY29E at ~15%
  capexUsd: { phase2: [90, 10, 0], solar: [50, 0, 0], sugar: [80, 95, 8], avocado: [18, 7, 0] },
  maintenance: [250, 275, 350],                               // India plants, Maamba Phase I and mine (₹ cr)
  debt: { msel: [55, 61, 58], phase2: [0, 290, 275], sugar: [0, 0, 90] }, // average US$ m outstanding
  rate: { msel: 9.15, phase2: 9.2, sugar: 9.0 }, baseFinance: 12, // AR FY26 note: NAPSA 9%, ZICB 9.5%, IZB SOFR+4.5%; MSEL 9.15%
  liquidity: [3200, 3000, 3200], yield: 4.0, oiOther: 36,     // FY26 interest+MF gains ₹110.5 cr on avg ₹2,767 cr; others ₹36.8 cr + dividends ₹1.0 cr
  zam: { daP1Usd: 32, daP2Usd: 16, daSolarUsd: 3.6, oiUsd: 4, miningPbtUsd: 16, taxP1Power: 15, taxNew: 30 },
  india: { tax: 25.17, upstreamDivUsd: 15 }, depRate: 4.7, gb0: 9078, nci: 35,
};
const K = FX.map(f => f / 10); // ₹ crore per US$ million
const zam = Y.map((_, i) => {
  const p1R = B.p1.revUsd[i] * K[i], p1E = p1R * B.p1.margin[i] / 100;
  const p2R = B.p2.fullRevUsd * B.p2.share[i] * K[i], p2E = p2R * B.p2.margin / 100;
  const sR = B.solar.fullRevUsd * B.solar.share[i] * K[i], sE = sR * B.solar.margin / 100;
  return { p1R, p1E, p2R, p2E, sR, sE, rev: p1R + p2R + sR, eb: p1E + p2E + sE };
});
const capexParts = Y.map((_, i) => ({ ...Object.fromEntries(Object.entries(B.capexUsd).map(([k, v]) => [k, v[i] * K[i]])), maintenance: B.maintenance[i] }));
const capex = capexParts.map(c => Math.round(Object.values(c).reduce((s, x) => s + x, 0)));
const intParts = Y.map((_, i) => ({ base: B.baseFinance, msel: B.debt.msel[i] * B.rate.msel / 100 * B.solar.share[i] * K[i], phase2: B.debt.phase2[i] * B.rate.phase2 / 100 * B.p2.cod[i] * K[i], sugar: B.debt.sugar[i] * B.rate.sugar / 100 * K[i] }));
const interest = intParts.map(p => Math.round(p.base + p.msel + p.phase2 + p.sugar));
const oiParts = Y.map((_, i) => ({ treasury: B.liquidity[i] * B.yield / 100, other: B.oiOther }));
const otherIncome = oiParts.map(p => Math.round(p.treasury + p.other));
const ebitda = Y.map((_, i) => zam[i].eb + B.inp.eb[i] + B.fap.rev[i] * B.fap.margin[i] / 100 + B.oth.eb[i]);
// Engine-consistent PBT (dep = rate × average gross block, capex added to gross block) → tax incl. minorities
let gb = B.gb0;
const taxBuild = Y.map((_, i) => {
  const open = gb; gb += capex[i]; const dep = B.depRate / 100 * (open + gb) / 2;
  const pbt = ebitda[i] - dep + otherIncome[i] - interest[i];
  const Z = B.zam, z = zam[i];
  const p1Pbt = z.p1E + Z.oiUsd * K[i] - Z.daP1Usd * K[i];
  const p2Pbt = z.p2E - Z.daP2Usd * B.p2.cod[i] * K[i] - intParts[i].phase2;
  const sPbt = z.sE - Z.daSolarUsd * B.solar.share[i] * K[i] - intParts[i].msel;
  const mining = Z.miningPbtUsd * K[i];
  const zTax = (p1Pbt - mining) * Z.taxP1Power / 100 + mining * Z.taxNew / 100 + Math.max(0, p2Pbt) * Z.taxNew / 100 + Math.max(0, sPbt) * Z.taxNew / 100;
  const zPbt = p1Pbt + p2Pbt + sPbt, zPat = zPbt - zTax, nci = zPat * B.nci / 100;
  const restPbt = pbt - zPbt, restTax = restPbt * B.india.tax / 100 + B.india.upstreamDivUsd * K[i] * B.india.tax / 100;
  const tax = zTax + restTax;
  return { dep, pbt, zPbt, zTax, zPat, nci, restPbt, restTax, tax, taxPct: tax / pbt * 100, rate: (tax + nci) / pbt * 100 };
});
const growth = (arr, base) => arr.map((x, i) => r4((x / (i ? arr[i - 1] : base) - 1) * 100));
const seg = (key, name, base, rev, eb, why) => ({ key, name, driverLabel: 'Revenue', marginLabel: 'EBITDA before other income', base, growth: growth(rev, base), revPct: [100, 100, 100], marginPct: rev.map((r, i) => r4(eb[i] / r * 100)), hist: { driver: key + 'Rev', revenue: key + 'Rev', adjEbitda: key + 'Eb' }, _why: why });
const fapEb = B.fap.rev.map((r, i) => r * B.fap.margin[i] / 100);
const segments = [
  seg('zam', 'Zambia: Maamba Phase I and II, solar (100%; 65% owned)', A26.zamRev, zam.map(z => z.rev), zam.map(z => z.eb), 'FY26 base = Zambia revenue from external customers ₹2,185.5 cr (US$247.5 m); EBITDA = MEL EBITDA US$151.4 m less ECL write-back US$15.5 m and its other income ~US$8.5 m = US$127.4 m (₹1,125 cr). Built in US$ × ₹/US$ (zamBuild).'),
  seg('inp', 'India power, O&M services and corporate', A26.inpRev, B.inp.rev, B.inp.eb, 'Residual: consolidated revenue and EBITDA (before other income, ex-ECL) less Zambia, ferro alloys and others. FY26 ₹909 cr / ₹410 cr: India power ~₹325 cr (standalone power PBT ₹179.7 cr + NBEIL PBT ₹79.5 cr + depreciation) plus O&M and project services to MEL, less corporate cost.'),
  seg('fap', 'Ferro alloys', A26.fapRev, B.fap.rev, fapEb, 'Segment revenue and result + depreciation (AR FY26 note 37): FY26 ₹1,200.5 cr gross, EBITDA ₹40.8 cr (3.4%).'),
  seg('oth', 'Agribusiness and others (avocado, sugar, healthcare)', 4.1, B.oth.rev, B.oth.eb, 'Others segment FY26 revenue ₹4.1 cr. Avocado ramps from ~1,200 t (FY27E); Kawambwa sugar commissions in Q4FY28 (US$55-60 m a year at full output). Valued at cost in the SOTP.'),
];
const as0 = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : {};
const keepVal = as0.valuation;
const as = {
  asOf: '2026-09-30',
  _note: 'Nava Ltd, consolidated, ₹ crore. Four segments (engine driver = revenue; EBITDA before other income and before ECL movements): Zambia (100%), India power/services/corporate (residual), ferro alloys, agribusiness/others. Builds in NAVA.build.js; multiples in NAVA.mult.js → NAVA.val.js. Profit is to owners: the tax line carries ZCCM-IH\'s 35% share of Zambian profit.',
  years: Y, segments,
  zamBuild: { ...B, rows: zam.map(z => Object.fromEntries(Object.entries(z).map(([k, v]) => [k, r1(v)]))) },
  unallocated: [0, 0, 0], _unallocLabel: 'Corporate cost sits inside the India residual', esop: [0, 0, 0],
  capex, capexBuild: capexParts.map(c => Object.fromEntries(Object.entries(c).map(([k, v]) => [k, Math.round(v)]))),
  _capexWhy: 'Remaining spend at Mar-26 by project in US$ m × ₹/US$: Phase II US$100 m (US$400 m less debt drawn US$214.6 m and sponsors\' equity US$100 m, plus capitalised interest), solar US$50 m (US$90 m less US$40.4 m funded), sugar US$183 m (US$200 m less ~US$16.5 m invested), avocado US$25 m (US$55 m less ~US$30 m); plus maintenance ₹250-350 cr. FY26 cash capex ₹1,807 cr.',
  depRateOnGrossBlock: B.depRate, _depWhy: 'FY26 D&A ₹377 cr ex-impairment = 4.3% of average gross block; 4.7% because ₹2,185 cr of capital work in progress (Phase II, solar) is capitalised in FY27-28 without passing through the engine\'s capex line. Bottom-up D&A ~₹420 / 545 / 685 cr; the engine gives ₹' + taxBuild.map(t => Math.round(t.dep)).join(' / ') + ' cr (same Sep-28E average within ~₹20 cr).',
  treasuryYield: [0, 0, 0], otherIncome, oiBuild: oiParts.map(p => ({ treasury: Math.round(p.treasury), other: p.other })),
  _otherIncomeWhy: 'Built from FY26\'s recurring parts (AR FY26 note on other income: interest ₹57.2 cr + mutual-fund gains ₹53.3 cr on average liquidity of ₹2,767 cr = 4.0%; dividends ₹1.0 cr and miscellaneous ₹36.8 cr). Gross liquidity ₹3,446 cr at Mar-26 held ~₹3,000-3,200 cr as project debt funds the build-out. FX gains (₹15.8 cr) and property-sale gains (₹23.7 cr) are not repeated.',
  interest, interestBuild: intParts.map(p => Object.fromEntries(Object.entries(p).map(([k, v]) => [k, Math.round(v)]))),
  _interestWhy: 'Interest on Phase II is capitalised until each unit commissions (CFO, 14-Aug-2026): expensed from ~Jun-Sep 2027 (60% of FY28E) on US$290 m at ~9.2%; solar US$63 m at 9.15% from Oct-2026; sugar US$90 m at ~9% from Q4FY28; ₹12 cr of bank charges and unwinding (FY26 ₹11.9 cr).',
  taxRate: taxBuild.map(t => r1(t.rate)), taxBuild: taxBuild.map(t => Object.fromEntries(Object.entries(t).map(([k, v]) => [k, r1(v)]))),
  _taxWhy: 'Tax plus ZCCM-IH\'s 35% of Zambian profit, as % of PBT. Zambia: MEL power at 15% (half the 30% rate from FY26, AR FY26), mining, Phase II (no holiday granted) and solar at 30%; India 25.17% plus Indian tax on Nava Global\'s US$15 m a year of dividends. No kwacha deferred-tax swings forecast. FY26 tax + minorities were 47.5% of PBT reported, ~35% before the one-offs; Q1FY27 42% (39% before the DTL).',
  payout: [30, 30, 30], _payoutWhy: 'FY26 DPS ₹8.50 = 31% of EPS; Nava Global pays at least 30% upstream.',
  _owcWhy: 'Not set, so the engine uses the FY26 balance-sheet ratio, as the Excel model does: (current assets ex-cash − other liabilities) ÷ revenue = −11.4%. It is negative because Screener\'s other liabilities hold ZCCM-IH\'s minority interest (₹2,019 cr) and deferred tax; growing with revenue it releases ₹56-170 cr a year, which stands in for the minority\'s share of profit that stays inside the group (the tax line deducts it as if paid out, ₹267-381 cr a year) net of real working-capital needs (receivables + inventories − payables ₹1,330 cr at Mar-26, ~25-31% of revenue). With 25% of revenue instead, net debt at Sep-27E would be ~₹400 cr higher (−₹14 a share).',
  dcf: { rf: 6.5, erp: 6, beta: 1.2917, terminalGrowth: 3, years: 3, fadeGrowthTo: 5, fadeMarginTo: 36, fadeCapexPctTo: 6, depPctOfSales: 9, rollForwardMonths: 6,
    _yearsWhy: 'Explicit FY28E-FY29E, then one normalised year (FY30E) and the terminal value. FY29E revenue growth (~25%) is a one-time step from Phase II\'s first full year and the sugar start-up; the engine fades growth from the last explicit year, so a longer fade would carry that step into FY30-FY38. FY30E: +5% (sugar to full output, avocado trees maturing), EBITDA margin 36% (FY29E 36.5%), capex 6% of revenue (maintenance), depreciation 9%.',
    _betaWhy: 'The engine discounts at rf + beta × ERP; beta set so the rate equals our WACC of 14.25%: cost of equity 15.5% (rf 6.5% + 6% ERP + ~3% for Zambian country risk on ~75% of EBITDA), post-tax debt ~7.5% (9.2% × (1 − ~20%)), debt ~15% of capital. (14.25 − 6.5) ÷ 6 = 1.2917.', _tgWhy: '3% in rupees: US$-indexed tariffs and rupee depreciation, but finite coal-plant and PPA lives (Phase I PPA to ~2036).' },
  scenarios: {
    bull: { label: 'Bull', narrative: 'Phase II runs from mid-2027 at Phase I\'s margins, ZESCO keeps paying on time, Indian merchant prices hold up, ferro-alloy margins recover to FY23 levels, and the market keeps the upper-quartile multiple it has paid since 2024.', fadeMarginTo: 38, segments: { zam: { growthDelta: 2, marginDelta: 2 }, inp: { growthDelta: 3, marginDelta: 2 }, fap: { marginDelta: 2 } } },
    bear: { label: 'Bear', narrative: 'Phase II slips another six months, Phase I margins drift to the bottom of the 45-50% range as the kwacha stays strong, merchant prices fall with India\'s solar glut, and the stock returns to its lower-quartile multiple.', fadeMarginTo: 33, segments: { zam: { growthDelta: -6, marginDelta: -3 }, inp: { growthDelta: -3, marginDelta: -3 }, fap: { marginDelta: -2 } } },
  },
  valuation: keepVal || { method: 'sotp', round: 1, parts: [{ name: 'Zambia', seg: 'zam', field: 'adjEbitda', year: 'Sep-28E', roll: ['FY28E', 'FY29E', 0.5], multiple: { base: 5, bull: 6, bear: 4 } }, { name: 'Net debt', netCash: true, roll: ['FY27E', 'FY28E', 0.5] }],
    blend: { round: 10, methods: [{ key: 'sotp', name: 'Sum of the parts (EV/EBITDA)', method: 'sotp', role: 'primary' }, { key: 'pe', name: 'P/E', method: 'pe', role: 'cross-check', year: 'Sep-28E', roll: ['FY28E', 'FY29E', 0.5], multiple: { base: 10, bull: 12, bear: 8 } }, { key: 'dcf', name: 'DCF', method: 'dcf', role: 'cross-check' }] } }, // skeleton; NAVA.val.js writes the real parts
};
fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
console.log('EBITDA', ebitda.map(Math.round).join(' / '), '| zam', zam.map(z => Math.round(z.eb)).join('/'), '| capex', capex.join('/'), '| interest', interest.join('/'), '| OI', otherIncome.join('/'));
console.log('tax+NCI %', taxBuild.map(t => r1(t.rate)).join('/'), '| tax %', taxBuild.map(t => r1(t.taxPct)).join('/'), '| NCI', taxBuild.map(t => Math.round(t.nci)).join('/'), '| PBT', taxBuild.map(t => Math.round(t.pbt)).join('/'), '| dep', taxBuild.map(t => Math.round(t.dep)).join('/'));
module.exports = { B, zam, taxBuild, capexParts, intParts, oiParts };
