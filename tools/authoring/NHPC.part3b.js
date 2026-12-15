// NHPC report, part 3b: our forecasts (drivers, P&L and cash summary, other-income build, tax-and-minorities build,
// GAM vs street, and the depreciation-timing memo for the engine workaround).
const X = require('./NHPC.ctx');
const { F, AS, ASJ, n0, n1, n2, eps, OI, TX, BLD, EPS26ADJ, EPS26, shortDate, BK, debt0, cash0, netDebt0, SH, Q1, L26 } = X;
const O = ASJ.oiBuild, ACT = BLD.OI_ACT, KEYS = BLD.OI_KEYS, LAB = BLD.OI_LABELS, T = ASJ.taxBuild;
const gapE = (v, s) => `${v >= s ? '+' : '−'}${Math.abs((v / s - 1) * 100).toFixed(0)}%`;
const HD = BK('HDFC Securities (retail research)'), CL = BK('CLSA');
const nd = F.treasury.map(t => -t), actTot = y => KEYS.reduce((s, k) => s + ACT[y][k], 0) + ACT[y].oneOffs;
// Depreciation memo: our plant-by-plant D&A vs the engine's single rate on gross block (see assumptions _depWhy)
const DEP_PLANT = [2620, 4140, 4560], epsPlant = F.eps.map((e, i) => e + (F.dep[i] - DEP_PLANT[i]) * (1 - T.etr[i] / 100) / SH);

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n2(eps[0])} / ₹${n2(eps[1])} / ₹${n2(eps[2])} (FY27-29E); the step-up comes in FY28, and we are ${gapE(eps[1], HD.eps.FY28E).replace('−', '')} below the one full street note`,
  blocks: [
    { p: `Consolidated, profit to owners, with no true-ups, regulatory one-offs or tax gains. **Revenue** grows ${AS.revenueGrowth.join(' / ')}%: FY27E adds Subansiri (units 1-4 all year, 5-8 through the year, 80% of claimed tariff), Teesta-V's return and Rangit-IV, against FY26's ₹489 cr of one-off interest from states; FY28E adds the full Subansiri tariff (90-95% after CERC's order), Pakal Dul and Kiru; FY29E Kwar. **EBITDA margin** ${AS.ebitdaMargin.join(' / ')}% as new plants, which earn ~85-90%, become ~45% of revenue. **Depreciation** ₹${F.dep.map(n0).join(' / ')} cr and **interest** ₹${AS.interest.map(n0).join(' / ')} cr as the new plants stop capitalising their costs (Q1FY27: ₹${n0(Q1.da)} cr and ₹${n0(Q1.finance)} cr). **Other income** falls from ₹{{F.otherIncome.0|num}} cr to ₹{{F.otherIncome.2|num}} cr as regulatory-deferral income on Subansiri ends. **Tax** at 25% (new regime) plus **minorities** (NHDC, and the Chenab partner from FY28E). **Dividend** at the government floor: ₹${F.dps.map(n2).join(' / ')}.` },
    { p: `**Engine workaround (depreciation timing).** Our model applies one depreciation rate (${AS.depRateOnGrossBlock}%) to gross block and adds capex to it at once; it cannot hold Subansiri, Pakal Dul and Kiru in work in progress until they commission. We chose the rate that matches our plant-by-plant depreciation over FY27-28 combined, so FY28 book (our valuation base) is right, but the model books ~₹470 cr too much depreciation in FY27E and ~₹450 cr too little in FY28E. On our plant build EPS would be ~₹${n2(epsPlant[0])} / ₹${n2(epsPlant[1])} / ₹${n2(epsPlant[2])}: FY27E is better than the model shows (roughly flat on FY26's ₹${n2(EPS26ADJ)} before one-offs), FY28E a little worse.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (before other income)', ref: 'fin.ebitda' }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income incl. regulatory-deferral income', ref: 'fin.otherIncome' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Net profit to owners (history as reported)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n2' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
      { name: 'Capex (cash)', ref: 'fin.capex' }, { name: 'Free cash flow (operating cash flow less capex)', ref: 'fin.fcf' },
    ], source: `Company (Screener.in, consolidated; FY26 on the company's presentation), GAM Research estimates. Reported FY26 EPS ₹${n2(EPS26)} includes ~₹${n2(EPS26 - EPS26ADJ)} of one-offs (earnings quality section). Net debt ₹${n0(netDebt0)} cr at Mar-26 (borrowings ₹${n0(debt0)} cr less cash and investments ₹${n0(cash0)} cr), ₹${nd.map(n0).join(' / ')} cr at Mar-27/28/29E. Historical DPS is Screener's (payout × EPS).` } },
    { exhibit: { type: 'table', title: 'Other income: built from its parts, not plugged (₹ crore)', head: ['', 'FY25 actual', 'FY26 actual', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...KEYS.map(k => [LAB[k], n0(ACT.FY25[k]), n0(ACT.FY26[k]), ...O[k].map(n0)]),
      ['Insurance claims and business interruption (not forecast)', n0(ACT.FY25.oneOffs), n0(ACT.FY26.oneOffs), '–', '–', '–'],
      { hl: true, cells: ['**Other income in the model (= engine)**', `**${n0(actTot('FY25'))}**`, `**${n0(actTot('FY26'))}**`, '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'] },
    ], source: `AR FY26 consolidated note 24.2 and statement of profit and loss (FY25 restated). Regulatory-deferral income is shown below PBT by the company; Screener and our model keep it in other income. Q1FY27: other income ₹${n0(Q1.otherIncome)} cr, regulatory-deferral income ₹${n0(Q1.rra)} cr, associates ₹${n1(Q1.associates)} cr.` } },
    { exhibit: { type: 'table', title: 'Tax and minorities: built, then entered as one rate (₹ crore)', head: ['', 'FY26 actual', ...TX.map(t => t.y)], rows: [
      ['Profit before tax (model)', n0(L26.pbtBeforeRda + L26.rda), ...TX.map(t => n0(t.pbt))],
      ['Tax (FY26: a credit on the regime switch; then 25% of PBT)', n0(L26.currentTax + L26.deferredTax), ...TX.map(t => n0(t.tax))],
      ['Minorities: NHDC (48.92% partner)', '', ...T.mi.nhdc.map(n0)],
      ['Minorities: Chenab Valley (41.84% partner)', '', ...T.mi.cvppl.map(n0)],
      ['Minorities: others', '', ...T.mi.others.map(n0)],
      ['Minorities: total', n0(L26.nci), ...TX.map(t => n0(t.mi))],
      { hl: true, cells: ['**Profit to owners**', `**${n0(L26.owners)}**`, ...TX.map(t => `**${n0(t.pat)}**`)] },
      ['Tax plus minorities as % of PBT (the engine\'s "tax rate")', '', ...TX.map(t => `${n1(t.rate)}%`)],
    ], source: 'AR FY26; Q1FY27 presentation (tax 24.2% of PBT); GAM Research (NHPC.build.js taxMi, checked against the model in NHPC.ctx.js)' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['Source (date)', 'EPS FY27E', 'EPS FY28E', 'Basis'], rows: [
      ['**GAM (model)**', `**${n2(eps[0])}**`, `**${n2(eps[1])}**`, '**Consolidated, to owners, before one-offs**'],
      ['GAM with plant-by-plant depreciation (memo)', n2(epsPlant[0]), n2(epsPlant[1]), 'Same, depreciation phased by commissioning'],
      [`${HD.broker} (${shortDate(HD.date)})`, n1(HD.eps.FY27E), n1(HD.eps.FY28E), HD.eps._basis],
      [`${CL.broker} (${shortDate(CL.date)}) *`, '–', '–', 'Recurring earnings to owners "roughly double by FY28" (press summary)'],
      ['GAM vs HDFC Securities', gapE(eps[0], HD.eps.FY27E), gapE(eps[1], HD.eps.FY28E), ''],
    ], source: 'HDFC Securities stock update (17-Feb-2026, read in full); * CLSA from press summaries. Other brokers\' estimates were not available to us.' } },
    { callout: `**Where we differ:** HDFC Securities' note predates the FY26 results, the 80% booking on Subansiri, Parbati-II's loss and the regime switch. Our FY28E (₹${n2(eps[1])}) assumes CERC allows 90-95% of Subansiri's cost, Pakal Dul and Kiru start a quarter late, the Chenab partner takes 41.84% of their profit, and interest of ₹${n0(AS.interest[1])} cr once the new plants stop capitalising it. If CERC allows Subansiri's full cost (~₹0.32 a share) and Pakal Dul and Kiru start on time (~₹0.13), FY28E EPS is ~₹${n2(eps[1] + 0.45)}, still below ₹${n1(HD.eps.FY28E)}.` },
  ],
};
module.exports = { forecasts };
