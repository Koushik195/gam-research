// Authoring source for the LT Foods (LTFOODS) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). Part A (this file +
// LTFOODS.partA2.js): chapters built on reported financials (Screener consolidated; Net Profit on the attributable basis through
// LTFOODS.patch.js; FY = April-March). Part B (LTFOODS.research.js + part2-6, shared LTFOODS.ctx.js / ctx2.js) adds the research
// chapters, cover, rating and statement notes. Usage: node tools/authoring/LTFOODS.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'LTFOODS', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/LTFOODS.update-Q2FY27.js instead, and initiation.json is left as published.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('LTFOODS: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'LT Foods annual reports and presentations; Screener.in; GAM Research', est: 'Company, GAM Research estimates' };
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SQ = SG.quarterly, SA = SG.annual, P6 = C.pl.fy26, P5 = C.pl.fy25;
const n = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => Math.round(a / b * 1000) / 10;
const pct2 = (a, b) => Math.round(a / b * 10000) / 100;
const cogs = p => p.materials + p.purchases + p.inventoryChange;
const gm = p => pct((p.revenue - cogs(p)), p.revenue);
const TARIFF26 = Math.round(P5.revenue * 0.07); // FY26 growth 26% reported vs 19% normalised for US tariffs (q4ppt slide 7): ~7% of FY25 revenue
const exTariffMargin = pct(P6.ebitda, P6.revenue - TARIFF26);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 2.4x in five years to ₹10,946 cr, EPS up 2.1x to ₹18.0, but EPS has stood still since FY24 (₹17.1 → ₹17.4 → ₹18.0) as margins slipped and finance cost rose',
  blocks: [
    { p: `LT Foods grew revenue from ₹4,644 cr in FY21 to ₹${n(P6.revenue)} cr in FY26, 19% a year. Three things did it: volume (basmati volume grew 12% in FY26 and double digits in most years), price (basmati prices rose sharply in FY23-24 and again in 2026), and acquisitions and consolidation (Golden Star, the US jasmine brand, became a subsidiary in May-2025 and added ₹495 cr of revenue in FY26). EBITDA (before other income) rose from ₹552 cr to ₹${n(P6.ebitda)} cr, and profit attributable to shareholders from ₹274 cr to ₹${n(P6.patOwners)} cr; EPS went from ₹8.57 to ₹18.01. The record is two halves. FY21-24 was the step-up: margin rose to 12.1% and EPS doubled to ₹17.09 as Daawat grew in India, Royal in the US and the minority in Daawat Foods was swapped into the parent. FY24-26 was a plateau: revenue rose 41% but EPS only 5%, because the EBITDA margin fell from 12.1% to 10.6%, depreciation rose from ₹153 cr to ₹245 cr (new plants, warehouses and Golden Star's leases) and finance cost from ₹83 cr to ₹131 cr. Part of the margin fall is arithmetic: US tariffs passed into price added roughly ₹${n(TARIFF26)} cr of revenue in FY26 that carries no margin; on revenue without it the FY26 margin would be ~${exTariffMargin}%.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹4,644 cr (FY21) to ₹10,946 cr (FY26); ₹{{F.sales.2|num}} cr in FY29E', unit: 'Revenue from operations (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY20', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
      { type: 'line', title: 'EBITDA margin: 10-12% for a decade; 10.6% in FY26, we model {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}', unit: 'EBITDA before other income ÷ revenue (%)', x: 'fin.labels', from: 'FY20', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 14, source: SRC.est },
    ] },
    { pair: [
      { type: 'hbar', title: 'Where each rupee of FY26 revenue went: 67 paise on paddy, rice and other materials', unit: 'FY26, % of revenue from operations (consolidated); other expenses = freight, packing, power, advertising', x: ['Materials (net of stock build)', 'Other expenses', 'Employees', 'EBITDA'], series: [{ name: 'Share', values: [pct2(cogs(P6), P6.revenue), pct2(P6.otherExp, P6.revenue), pct2(P6.employee, P6.revenue), pct2(P6.ebitda, P6.revenue)], fmt: 'pct' }], labels: 'all', highlight: 'EBITDA', source: 'AR FY26 consolidated P&L and notes 37-43' },
      { type: 'column', title: 'EPS: ₹8.6 (FY21) to ₹17.1 (FY24), then ₹17.4 and ₹18.0; we forecast ₹{{F.eps.2|n1}} by FY29E', unit: 'EPS (₹), reported; FY27-29E = GAM', x: 'fin.labels', from: 'FY20', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.est },
    ] },
    { exhibit: { type: 'table', title: 'FY24 → FY26: the P&L (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Note'], wide: [4], rows: [
      ['Revenue from operations', '{{A.sales.9|num}}', '{{A.sales.10|num}}', '{{A.sales.11|num}}', `FY26 +26%: basmati +29% (volume +12%), Golden Star ₹495 cr, US tariffs in price; India ₹${n(C.geo.fy26.india)} cr, Americas ₹${n(C.geo.fy26.america)} cr`],
      ['Gross margin (%)', '–', `${gm(P5)}%`, `${gm(P6)}%`, 'Tariff pass-through, organic remodelling, shipment terms with the US subsidiary'],
      ['EBITDA (before other income)', '{{A.ebitda.9|num}}', '{{A.ebitda.10|num}}', '{{A.ebitda.11|num}}', `Company EBITDA (incl. other income) ₹${n(P5.companyEbitda)} cr / ₹${n(P6.companyEbitda)} cr`],
      ['Other income (incl. equity-accounted share)', '{{A.otherIncome.9|num}}', '{{A.otherIncome.10|num}}', '{{A.otherIncome.11|num}}', `FY25 had ₹62.9 cr of fees from Golden Star (then a JV); FY26 a ₹9.3 cr remeasurement gain on it`],
      ['Depreciation and amortisation', '{{A.dep.9|num}}', '{{A.dep.10|num}}', '{{A.dep.11|num}}', `FY26: plant ₹${C.dna.fy26.ppe} cr, leased assets ₹${C.dna.fy26.rou} cr, intangibles ₹${C.dna.fy26.intangibles} cr`],
      ['Finance cost', '{{A.interest.9|num}}', '{{A.interest.10|num}}', '{{A.interest.11|num}}', `FY26: working-capital loans ₹${C.financeCostNote.fy26.wcLoans} cr, bill discounting ₹${C.financeCostNote.fy26.billDiscounting} cr, leases ₹${C.financeCostNote.fy26.leaseInterest} cr`],
      ['Profit before tax', '{{A.pbt.9|num}}', '{{A.pbt.10|num}}', '{{A.pbt.11|num}}', `Tax ₹${n(P5.tax)} cr (FY25), ₹${n(P6.tax)} cr (FY26): ~26-28%`],
      { hl: true, cells: ['**Net profit (attributable)**', '**{{A.pat.9|num}}**', '**{{A.pat.10|num}}**', '**{{A.pat.11|num}}**', `Minorities ₹${P5.nci} cr in FY25 (Nature Bio Foods, bought out Dec-2024), nil in FY26`] },
      ['EPS (₹)', '17.09', '17.43', '18.01', 'Dividend ₹3 a share for FY26 (17% payout)'],
    ], source: 'Screener.in (Net Profit = profit attributable to owners, LTFOODS.patch.js); AR FY26 consolidated statements and notes 35-43' } },
    { callout: '**Our view:** LT Foods is a well-run, volume-led rice business whose earnings stalled for two years while it bought Golden Star, rebuilt its organic arm and absorbed US tariffs and Gulf freight. We forecast revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for FY27-29E, ~17% a year from FY26: a return to growth, but well short of the ~30% a year the street models for FY26-28.' },
  ],
};

const margins = {
  id: 'margins', nav: 'Margins & costs', kicker: 'Profitability', title: 'Margins: basmati earns 12-13% EBITDA, organic fell from ~10% to 4%, ready-to-heat still loses money; the group sits at ~11%',
  blocks: [
    { p: `Paddy and rice are about two-thirds of revenue (materials net of stock build ${pct(cogs(P6), P6.revenue)}% in FY26), so the gross margin, ${gm(P6)}% in FY26 and ${gm(P5)}% in FY25, is the swing line. It depends on three things: the price paid for paddy in the October-December harvest (LT buys a year's needs and ages rice for 12-24 months), the price it can charge a year or two later, and freight and duties in between. Basmati, 89% of revenue, earned a 12.3% EBITDA margin in FY26 (11.3% in Q4FY26, ~13% in Q1FY27; management calls 13-14% ±1% normal). Organic foods and ingredients earned 5.8% (about 10% a year earlier) and only 4% in Q1FY27 while the business moved from selling to wholesalers to selling to retailers in Europe. Ready-to-heat and ready-to-cook lost 9.6% of revenue. Below the gross margin, advertising and freight sit in other expenses (${pct(P6.otherExp, P6.revenue)}% of revenue); logistics alone was 4.7% of revenue in Q1FY27 after Middle East container rates went from ~US$200 to ~US$4,000.` },
    { pair: [
      { type: 'line', title: 'Quarterly EBITDA margin: 9-12%; Q4FY26 dipped to 9.2% on one-off US tariff and inventory costs', unit: 'EBITDA before other income ÷ revenue (%), Screener quarterly', x: 'Q.labels', series: [{ name: 'EBITDA margin', ref: 'Q.opm', fmt: 'pct0' }], labels: 'all', min: 6, max: 14, source: 'Screener.in quarterly results' },
      { type: 'column', title: 'Segment EBITDA margins: basmati steady, organic and RTH weak', unit: 'Segment EBITDA margin (%), company basis (includes other income); Q = quarter', x: SQ.map(q => q.q).concat(['FY26']), series: [{ name: 'Basmati & specialty rice', values: [...SQ.map(q => q.bsrMarginPct), SA[1].bsrMarginPct], fmt: 'pct' }, { name: 'Organic foods & ingredients', values: [...SQ.map(q => q.ofiMarginPct), SA[1].ofiMarginPct], fmt: 'pct' }, { name: 'RTH & RTC', values: [...SQ.map(q => q.rthMarginPct), SA[1].rthMarginPct], fmt: 'pct' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations (segment margins rounded as published)' },
    ] },
    { callout: '**Why we model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}:** basmati at 12.5% / 12.4% / 12.6% (company basis, which includes other income), organic at 5.5% / 8% / 9.5% and RTH at −8% / −5% / −2%, less the ~₹40 cr of other income that sits inside segment EBITDA. FY27E is helped by rice bought before prices rose (₹56 a kilo for 3.46 lakh tonnes of rice in stock at Jun-26) and hurt by Gulf freight; FY28E carries the dearer 2026 crop (new paddy ~20% above last year\'s opening price). Each 0.5pp on basmati margin is ~₹60-70 cr of EBITDA, ~₹1.4 of EPS (~6%).' },
  ],
};

module.exports = { financials, margins, RD, SG, C, n, pct, pct2, gm, cogs };
if (require.main === module) require('./LTFOODS.partA2').write();
