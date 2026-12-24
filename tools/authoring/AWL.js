// Authoring source for the AWL Agri Business (formerly Adani Wilmar) initiating-coverage report (as of 30-Sep-2026, Q1FY27
// basis). Part A (this file + AWL.partA2.js): chapters built on reported financials (Screener consolidated; operating profit
// on the company's operational-EBITDA basis through AWL.patch.js; FY = April-March). Part B (AWL.research.js + part2-6,
// shared AWL.ctx.js / ctx2.js) adds the research chapters, cover, rating and statement notes. Usage: node tools/authoring/AWL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'AWL', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/AWL.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('AWL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'AWL Agri Business annual reports and presentations; Screener.in; GAM Research', est: 'Company, GAM Research estimates' };
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SQ = SG.quarterly, SA = SG.annual, F6 = C.fy26, F5 = C.fy25, ER = C.eps.rows;
const n = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => Math.round(a / b * 1000) / 10;
const pct2 = (a, b) => Math.round(a / b * 10000) / 100;
const cogs = F6.rawMaterials + F6.stockInTrade + F6.inventoryChange - (F6.opEbitda - F6.reportedEbitda); // net of the hedge gain booked in other income
const qRev = q => q.eoRev + q.foodRev + q.ieRev;
const perT = a => Math.round(a.opEbitda / a.totVol) * 10; // ₹ a tonne (₹ cr ÷ mn t x 10), rounded to ₹10
const A5 = SA.filter(a => a.fy >= 'FY22');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue has doubled since FY21 on volume and oil prices; profit has gone ₹729 cr → ₹148 cr → ₹1,226 cr → ₹1,045 cr, because ₹3-4 of EBITDA on every kilo is all there is',
  blocks: [
    { p: `AWL's revenue rose from ₹37,090 cr in FY21 to ₹${n(F6.revenue)} cr in FY26, 15% a year. Volume did a little over half of that (4.5 to 6.85 million tonnes, ~9% a year: edible oils 3.0 to 4.26 mt, Food & FMCG 0.5 to 1.24 mt); the rest is the price of oil, which rose by two-thirds between FY20 and FY22, fell by a quarter in FY24 and has risen again since the Sep-2024 duty hike. Profit has not followed a line. Operational EBITDA (before other income, with the hedge result inside cost of materials) was ₹1,325 cr in FY21, ₹1,736 cr in FY22, ₹1,661 cr in FY23, ₹1,135 cr in FY24, ₹2,482 cr in FY25 and ₹${n(F6.opEbitda)} cr in FY26: between ₹1,900 and ₹3,800 a tonne. FY24 was hit by falling prices and what the company calls a hedge misalignment (a loss in Q2FY24); FY25 was lifted by the duty hike, which raised the value of oil already in stock (Q3FY25 EBITDA ₹792 cr). Below EBITDA sit ₹${n(F6.financeCost)} cr of finance costs, mostly on bank-funded trade credit, so net profit swung from ₹729 cr (FY21) to ₹148 cr (FY24) to ₹1,226 cr (FY25) and ₹${n(F6.profit)} cr (FY26). EPS: ₹6.37, ₹6.18, ₹4.48, ₹1.14, ₹9.43, ₹8.04.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹37,090 cr (FY21) to ₹74,731 cr (FY26); ₹{{F.sales.2|num}} cr in FY29E', unit: 'Revenue from operations (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY20', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
      { type: 'line', title: 'EBITDA margin: 2-4% of revenue, set by oil prices, duties and hedges; we model {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}', unit: 'Operational EBITDA margin on revenue (%); company basis (hedge result inside cost of materials)', x: 'fin.labels', from: 'FY20', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 6, source: SRC.est },
    ] },
    { pair: [
      { type: 'hbar', title: 'Where each rupee of FY26 revenue went: 89 paise on oil, grain and other materials', unit: 'FY26, % of revenue from operations (consolidated); other expenses = freight, packing, power, advertising', x: ['Materials (net of hedge gain)', 'Other expenses', 'Employees', 'Operational EBITDA'], series: [{ name: 'Share', values: [pct2(cogs, F6.revenue), pct2(F6.otherExpenses, F6.revenue), pct2(F6.employee, F6.revenue), pct2(F6.opEbitda, F6.revenue)], fmt: 'pct' }], labels: 'all', highlight: 'Operational EBITDA', source: 'AR FY26 consolidated P&L and notes 28-33' },
      { type: 'column', title: 'EPS: ₹6.4 (FY21) to ₹1.1 (FY24) to ₹8.0 (FY26); exceptional items are small', unit: 'EPS (₹); before = excluding exceptional items after tax (Screener)', x: ER.map(e => e.fy), series: [{ name: 'Reported', values: ER.map(e => e.reported), fmt: 'n1' }, { name: 'Before exceptional items', values: ER.map(e => e.before), fmt: 'n1' }], labels: 'all', source: 'Screener.in (EPS; profit excluding exceptional items); AR FY26 note 37' },
    ] },
    { exhibit: { type: 'table', title: 'FY24 → FY26: the P&L (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Note'], wide: [4], rows: [
      ['Revenue from operations', '{{A.sales.8|num}}', '{{A.sales.9|num}}', '{{A.sales.10|num}}', 'FY26: edible oils +20% (volume +6%), Food & FMCG +3%, industry essentials +11%'],
      ['Operational EBITDA (before other income)', '{{A.ebitda.8|num}}', '{{A.ebitda.9|num}}', '{{A.ebitda.10|num}}', `FY26 reported ₹${n(F6.reportedEbitda)} cr plus the ₹${(F6.opEbitda - F6.reportedEbitda).toFixed(0)} cr hedge gain booked in other income`],
      ['Other income (excl. hedge gain; incl. exceptional items)', '{{A.otherIncome.8|num}}', '{{A.otherIncome.9|num}}', '{{A.otherIncome.10|num}}', 'FY26: deposit interest ₹123 cr, customer interest ₹48 cr, less ₹26 cr exceptional (labour codes)'],
      ['Depreciation and amortisation', '{{A.dep.8|num}}', '{{A.dep.9|num}}', '{{A.dep.10|num}}', 'New plants capitalised (work in progress ₹1,056 cr → ₹443 cr); GD Foods and Omkar consolidated'],
      ['Finance cost', '{{A.interest.8|num}}', '{{A.interest.9|num}}', '{{A.interest.10|num}}', `FY26: trade credits and working-capital loans ₹${n(C.financeCostNote.fy26.wcLoansTradeCredits)} cr, exchange differences ₹${n(C.financeCostNote.fy26.fxOnBorrowings)} cr`],
      ['Profit before tax (before joint ventures)', '{{A.pbt.8|num}}', '{{A.pbt.9|num}}', '{{A.pbt.10|num}}', `Tax ₹${n(F5.tax)} cr (FY25), ₹${n(F6.tax)} cr (FY26): ~27.5%`],
      ['Share of joint ventures', '(23)', n(F5.jvShare), n(F6.jvShare), 'KTV Health Food and Vishakha Polyfab (50% each)'],
      { hl: true, cells: ['**Net profit**', '**{{A.pat.8|num}}**', '**{{A.pat.9|num}}**', '**{{A.pat.10|num}}**', `Minorities ₹${F6.nci} cr in FY26 (GD Foods 20%, Omkar 33%)`] },
      ['EPS (₹)', '1.14', '9.43', '8.04', 'Dividend ₹1 a share for FY26, the first since listing'],
    ], source: 'Screener.in (operating profit restated to the operational basis, AWL.patch.js); AR FY26 consolidated statements and notes 28, 32, 37, 43' } },
    { callout: '**Our view:** this is a volume business with a thin, volatile unit margin and a large financing bill. Volume has grown every year; profit per tonne has not. We forecast revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} (FY27E lifted by the oil-price rise of March 2026, FY28E held back by the Sep-2026 duty cut) and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for FY27-29E, ~8% a year from FY26.' },
  ],
};

const margins = {
  id: 'margins', nav: 'Margins & costs', kicker: 'Profitability', title: 'Margins: think in rupees per tonne. Edible oils ₹2,900-5,900, industry essentials ₹1,100-4,700, food 0-5% of sales; Q1FY27 was near the top on all three',
  blocks: [
    { p: `Management guides in rupees per tonne because a percentage margin moves with the oil price even when the profit on a litre does not. On that measure group operational EBITDA was ₹${n(perT(A5[0]))} a tonne in FY22, ₹${n(perT(A5[1]))} in FY23, ₹${n(perT(A5[2]))} in FY24, ₹${n(perT(A5[3]))} in FY25 and ₹${n(perT(A5[4]))} in FY26; the company calls ₹3,500-3,600 its steady state. Edible oils earn most of it: ₹${n(SA.at(-1).eoEbitdaPerT)} a tonne in FY26 (about ₹4.4 a kilo), with a range of ₹2,937 (FY24) to ₹5,888 (FY25). What moves it is the timing between buying crude oil (30-35 days of stock, a 35-40 day voyage) and selling packs: AWL raises prices quickly when oil rises and delays cuts when it falls, and hedges part of the position with derivatives. When the hedge and the physical stock move out of step (FY24), or the government changes duty (FY25 up, Sep-2026 down), the unit margin jumps or collapses for a few quarters. Q1FY27 sat near the top: edible oils ₹${n(C.q1fy27.eoEbitdaPerT)} a tonne, industry essentials ₹${n(C.q1fy27.ieEbitdaPerT)}, food ${C.q1fy27.foodMarginPct}% of sales.` },
    { pair: [
      { type: 'line', title: 'Quarterly operational EBITDA margin: 2.5-4.7% over the last nine quarters', unit: 'Operational EBITDA ÷ revenue (%), company basis', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => pct(q.opEbitda, qRev(q))), fmt: 'pct' }], labels: 'all', min: 0, max: 6, source: 'Results presentations (operational EBITDA trend), Q1FY25-Q1FY27' },
      { type: 'column', title: 'EBITDA per tonne: edible oils swing between ₹2,900 and ₹5,900', unit: 'Segment EBITDA per tonne (₹); FY22-24 standalone, FY25-26 consolidated', x: A5.map(a => a.fy), series: [{ name: 'Edible oils', values: A5.map(a => a.eoEbitdaPerT), fmt: 'num' }, { name: 'Industry essentials', values: A5.map(a => a.ieEbitdaPerT), fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation (standalone segment EBITDA); AR FY26 note 43; volumes from the ten-year table' },
    ] },
    { callout: '**Why we model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}:** edible oils at ₹4,400 / 4,300 / 4,350 a tonne (guidance ₹4,000-4,500; Q1FY27 ₹5,030, then a stock effect from the 24-Sep duty cut), industry essentials at ₹3,600 / 3,400 / 3,500 (guidance ₹3,000-3,500) and Food & FMCG at 4.3% / 4.6% / 5.0% of sales (guidance 3-4%, FY26 4.9%, Q1FY27 6.0%), less ₹310-350 cr of unallocated cost. Each ₹500 a tonne on edible oils is ~₹235 cr of FY28E EBITDA, ~₹1.3 of EPS (~14%): that is the swing factor.' },
  ],
};

module.exports = { financials, margins, RD, SG, C, n, pct, pct2 };
if (require.main === module) require('./AWL.partA2').write();
