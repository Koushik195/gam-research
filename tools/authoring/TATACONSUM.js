// Authoring source for the Tata Consumer Products initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). Part A (this
// file + TATACONSUM.partA2.js): chapters built on reported financials (Screener, consolidated; FY = April-March; Capital Foods
// from 1-Feb-2024, Organic India from 16-Apr-2024). Part B (TATACONSUM.research.js + part2-6, shared TATACONSUM.ctx/ctx2.js)
// adds the research chapters, cover, rating and statement notes. Usage: node tools/authoring/TATACONSUM.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'TATACONSUM', 'research');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('TATACONSUM: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Tata Consumer annual reports; Screener.in (consolidated); GAM Research', est: 'Company, GAM Research estimates' };
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SQ = SG.quarterly, F6 = C.fy26, EXR = C.eps.rows.filter(r => r.profitForPe);
const n = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => Math.round(a / b * 1000) / 10;
const beiOf = r => Math.round(r.epsReported * r.profitForPe / r.profitForEps * 100) / 100;
const cogs = F6.materials + F6.purchases + F6.inventoryChange, othEx = F6.otherExpenses - F6.adAndSales - F6.freight;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 12% a year since FY21, mostly through acquisitions and the new growth businesses; EPS before one-offs grew ~11% a year, held back by costly deals and tea-cost swings',
  blocks: [
    { p: `Tata Consumer's revenue rose from ₹11,602 cr in FY21 to ₹${n(F6.revenue)} cr in FY26 (11.8% a year). Three things drove it: price (tea in FY22-FY25, salt and coffee), the growth businesses (Sampann, NourishCo water and RTD, Soulfull), which went from 8% of the India business in FY21 to 31% in FY26, and two acquisitions: Capital Foods (75% from 1-Feb-2024) and Organic India (from 16-Apr-2024), which added ~₹1,300 cr of revenue in FY26 (Capital Foods ₹790 cr). Profit grew less smoothly. EBITDA margin (Screener basis) was 13.3% in FY21, peaked at 15.0% in FY24 and fell to 14.1% in FY25 and 13.8% in FY26: tea costs spiked in FY25 and coffee costs squeezed the US business in FY26. Below EBITDA, the acquisitions added ~₹250 cr a year of brand amortisation and, until the Aug-2024 rights issue, bridge-loan interest (finance cost ₹290 cr in FY25). EPS before exceptional items went from ₹10.3 (FY22) to ₹15.5 (FY26), ~11% a year, with a dip in FY25.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹11,602 cr (FY21) to ₹20,290 cr (FY26), ₹{{F.sales.2|num}} cr in FY29E', unit: 'Revenue from operations (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY17', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
      { type: 'line', title: 'EBITDA margin: 15.0% peak in FY24, 13.8% in FY26; we model {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}', unit: 'EBITDA margin on revenue (%), Screener basis (excludes all other income)', x: 'fin.labels', from: 'FY17', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 18, source: SRC.est },
    ] },
    { pair: [
      { type: 'hbar', title: 'Where each rupee of FY26 revenue went', unit: 'FY26, % of revenue from operations (consolidated)', x: ['Materials and traded goods', 'Employees', 'Advertising and sales charges', 'Freight', 'Other costs', 'EBITDA'], series: [{ name: 'Share', values: [pct(cogs, F6.revenue), pct(F6.employee, F6.revenue), pct(F6.adAndSales, F6.revenue), pct(F6.freight, F6.revenue), pct(othEx, F6.revenue), pct(F6.revenue - cogs - F6.employee - F6.otherExpenses, F6.revenue)], fmt: 'pct' }], labels: 'all', highlight: 'EBITDA', source: 'AR FY26 consolidated P&L and notes 23-28' },
      { type: 'column', title: 'EPS: reported vs before exceptional items', unit: 'EPS (₹), attributable, as reported (FY25-26 on period-end shares)', x: EXR.map(e => e.fy), series: [{ name: 'Reported', values: EXR.map(e => e.epsReported), fmt: 'n1' }, { name: 'Before one-offs', values: EXR.map(beiOf), fmt: 'n1' }], labels: 'all', source: 'Screener.in (EPS, Profit for EPS, Profit for PE schedules); AR FY24-26 notes 29-30' },
    ] },
    { exhibit: { type: 'table', title: 'FY24 → FY26: the P&L (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Note'], wide: [4], rows: [
      ['Revenue from operations', '{{A.sales.9|num}}', '{{A.sales.10|num}}', '{{A.sales.11|num}}', 'FY24 has two months of Capital Foods; FY25 adds Organic India (from 16-Apr-2024)'],
      ['EBITDA (before other income)', '{{A.ebitda.9|num}}', '{{A.ebitda.10|num}}', '{{A.ebitda.11|num}}', 'Company EBITDA ₹2,323 / 2,502 / 2,815 cr includes ~₹23 cr of operating other income'],
      ['Other income outside segment results', '206', '170', '142', 'Interest on deposits and ICDs, fund gains, dividends on strategic stakes'],
      ['Depreciation and amortisation', '377', '601', '627', 'FY25-26 include ~₹250 cr a year of amortisation of acquired brands'],
      ['Finance cost', '130', '290', '137', 'FY25: bridge loans for the acquisitions, repaid from the Aug-2024 rights issue'],
      ['Exceptional items', '(327)', '(5)', '(20)', 'FY24: deal and Tata Coffee scheme costs; FY25-26: write-downs net of earn-out gains'],
      ['Share of Tata Starbucks and associates', '(86)', '(93)', '(91)', 'Equity-accounted: Starbucks JV (50%) −₹49 cr in FY26, plantation associates −₹41 cr'],
      { hl: true, cells: ['**Net profit (attributable)**', '**{{A.pat.9|num}}**', '**{{A.pat.10|num}}**', '**{{A.pat.11|num}}**', 'Minorities ₹65 cr (FY24), ₹9 cr (FY25), ₹4.5 cr (FY26): Tata Coffee merged in Jan-2024'] },
      ['EPS (₹): reported / before exceptional items', '11.92 / 13.95', '13.06 / 12.77', '15.59 / 15.53', 'Company FY26 EPS before exceptional items ₹15.64; adjusted for brand amortisation ₹17.30'],
    ], source: 'Screener.in; AR FY24 and FY26 consolidated statements and notes 26-30, 35, 38' } },
    { callout: '**Our view:** this is a business that has bought and built its way into faster growth, and paid for it in returns. Revenue is up 75% since FY21, but return on equity is ~7% because ₹19,000 cr of goodwill and brands sit on the balance sheet. We forecast revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for FY27-29E: ~19% a year, the fastest in the company\'s history, driven by the growth businesses, lower tea costs in FY26 feeding through and operating leverage. That growth is the whole investment case.' },
  ],
};

const margins = {
  id: 'margins', nav: 'Margins & costs', kicker: 'Profitability', title: 'Margins: hostage to tea and coffee prices, with mix slowly working in the company\'s favour; management guides +50-70bp for FY27',
  blocks: [
    { p: `Materials and traded goods take ~58% of revenue (FY26; 57% in FY25). The swing factors are tea (India auction prices for Tata Tea; Kenyan and other origins for Tetley), coffee (Arabica for Eight O'Clock in the US; Robusta for the Vietnamese and Indian solubles plants) and, more recently, the inputs of the growth businesses (pulses, spices, dry fruits, packaging). Tea is the biggest: when tea prices rose sharply in FY25 the India segment's EBITDA margin fell from 16.2% to 12.8%; when they fell in FY26 Tata cut prices but rebuilt the margin to 15.2%. Coffee cut the other way: record coffee prices helped the plantations and solubles business in FY25 (segment EBITDA margin 24.7%) and squeezed the US branded business in FY26. The structural tailwind is mix: Capital Foods and Organic India earn ~48-49% gross margins against 33-36% for tea and salt, and Sampann has moved from a −5% operating margin in 2020 to ~12%. Q1FY27 EBITDA margin was 13.6% (company basis), +70bp YoY.` },
    { pair: [
      { type: 'line', title: 'Quarterly EBITDA margin: 12.7-14.6% over the last nine quarters', unit: 'EBITDA margin on revenue (%), Screener basis', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.ebitda / q.revenue * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 10, max: 17, source: 'Screener.in quarterly results (consolidated)' },
      { type: 'column', title: 'Segment EBITDA margin: India recovered in FY26, the coffee businesses swapped places', unit: 'Segment result + segment D&A, % of segment revenue', x: SG.annual.map(a => a.fy), series: [{ name: 'India', values: SG.annual.map(a => pct(a.inEbitda, a.inRev)), fmt: 'pct' }, { name: 'International', values: SG.annual.map(a => pct(a.intlEbitda, a.intlRev)), fmt: 'pct' }, { name: 'Non-branded', values: SG.annual.map(a => pct(a.nbEbitda, a.nbRev)), fmt: 'pct' }], labels: 'all', source: 'AR FY24 and FY26 consolidated note 38' },
    ] },
    { callout: '**Why we model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}:** management guides 50-70bp of margin expansion in FY27 and a 17-20% medium-term margin for a "good food business"; tea is 7-10% inflationary again but price increases began in June, salt MRP rose ~7%, coffee costs are falling for the US business and headcount is flat. We take the middle of the FY27 guidance and ~0.4-0.5pp a year after. Each 1pp of FY28E EBITDA margin is ~₹250 cr of EBITDA, ~₹1.8 of EPS (~8%).' },
  ],
};

module.exports = { financials, margins, RD, SG, C, n, pct };
if (require.main === module) require('./TATACONSUM.partA2').write();
