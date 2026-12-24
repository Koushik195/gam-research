// Authoring source for the Patanjali Foods initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). Part A (this file +
// PATANJALI.partA2.js): chapters built on reported financials (Screener: consolidated FY25-26, standalone FY15-24 spliced in by
// PATANJALI.patch.js; FY = April-March). Part B (PATANJALI.research.js + part2-6, shared PATANJALI.ctx/ctx2.js) adds the
// research chapters, cover, rating and statement notes. Usage: node tools/authoring/PATANJALI.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'PATANJALI', 'research');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('PATANJALI: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Patanjali Foods annual reports; Screener.in (standalone to FY24, consolidated FY25-26); GAM Research', est: 'Company, GAM Research estimates' };
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SQ = SG.quarterly, SA = SG.annual, F6 = C.fy26, ER = C.eps.rows.filter(r => r.fy >= 'FY21');
const n = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => Math.round(a / b * 1000) / 10;
const cogs = F6.materials + F6.purchases + F6.inventoryChange, othEx = F6.otherExpenses - F6.adAndSales - F6.freight;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 2.5x since FY21 on edible-oil prices and three purchases from the promoter; EPS before one-offs only ~₹7-12, because the bulk of the business earns 2-4%',
  blocks: [
    { p: `Patanjali Foods' revenue rose from ₹16,319 cr in FY21 (its first full year under Patanjali) to ₹${n(F6.revenue)} cr in FY26, ~20% a year. Most of that is edible oil: prices roughly doubled from 2020 to 2022, fell back in FY24 and rose again after the Sep-2024 duty hike. The rest came from the FMCG businesses bought from Patanjali Ayurved: biscuits (May-2021, ₹60 cr), the foods retail business (Jul-2022, ₹690 cr) and home & personal care (Nov-2024, ₹1,100 cr). FMCG revenue went from ₹1,683 cr in FY22 to ₹11,188 cr in FY26. Profit has not kept pace. EBITDA (excluding other income) was ₹957 cr in FY21 and ₹1,762 cr in FY26; the margin has moved between 4.1% and 6.2% with edible-oil prices. EPS before one-offs (post-bonus basis) went ₹9.1 (FY22) → ₹8.2 → ₹7.0 → ₹12.0 (FY25, HPC and the duty hike) → ₹10.7 (FY26). The reported FY26 EPS of ₹${F6.eps} includes a ₹788 cr tax credit for earlier years and ₹199 cr of exceptional costs.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹16,319 cr (FY21) to ₹40,170 cr (FY26), ₹{{F.sales.2|num}} cr in FY29E', unit: 'Revenue from operations (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
      { type: 'line', title: 'EBITDA margin: 4-6% and tied to oil prices; we model {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}', unit: 'EBITDA margin on revenue (%), Screener basis (excludes other income)', x: 'fin.labels', from: 'FY19', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 8, source: SRC.est },
    ] },
    { pair: [
      { type: 'hbar', title: 'Where each rupee of FY26 revenue went: 87 paise on oils, seeds and traded goods', unit: 'FY26, % of revenue from operations (consolidated)', x: ['Materials and traded goods', 'Employees', 'Advertising and promotion', 'Freight', 'Other costs (incl. royalty, ESOP, bad-debt provisions)', 'EBITDA'], series: [{ name: 'Share', values: [pct(cogs, F6.revenue), pct(F6.employee, F6.revenue), pct(F6.adAndSales, F6.revenue), pct(F6.freight, F6.revenue), pct(othEx, F6.revenue), pct(F6.revenue - cogs - F6.employee - F6.otherExpenses, F6.revenue)], fmt: 'pct' }], labels: 'all', highlight: 'EBITDA', source: 'AR FY26 consolidated P&L and notes 22-28' },
      { type: 'column', title: 'EPS: reported vs before one-offs (post-bonus basis)', unit: 'EPS (₹); FY21 at a normal tax rate (₹167 cr deferred-tax credit removed); FY26 without exceptional items and the earlier-year tax credit', x: ER.map(e => e.fy), series: [{ name: 'Reported', values: ER.map(e => e.reported), fmt: 'n1' }, { name: 'Before one-offs', values: ER.map(e => e.beforeOneOffs), fmt: 'n1' }], labels: 'all', source: 'Screener.in (EPS and Profit excl. exceptional items); AR FY26 notes 29, 35; GAM' },
    ] },
    { exhibit: { type: 'table', title: 'FY24 → FY26: the P&L (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Note'], wide: [4], rows: [
      ['Revenue from operations', '{{A.sales.9|num}}', '{{A.sales.10|num}}', '{{A.sales.11|num}}', 'FY25 includes five months of HPC (from 1-Nov-2024); FY25 restated for scheme reclassification'],
      ['EBITDA (before other income)', '{{A.ebitda.9|num}}', '{{A.ebitda.10|num}}', '{{A.ebitda.11|num}}', 'Company EBITDA (incl. other income) ₹1,931 cr in FY26'],
      ['Other income (before exceptional items)', '219', '132', '178', 'FY26: ₹64.6 cr interest on tax refunds, ₹39.9 cr fund gains, ₹27.0 cr FX gains'],
      ['Depreciation, amortisation, impairment', '{{A.dep.9|num}}', '{{A.dep.10|num}}', '{{A.dep.11|num}}', 'FY25 incl. ₹21.8 cr impairment of closed plants'],
      ['Finance cost', '{{A.interest.9|num}}', '{{A.interest.10|num}}', '{{A.interest.11|num}}', 'Borrowings ₹781 cr (Mar-25) → ₹2,784 cr (Mar-26)'],
      ['Exceptional items', '–', '–', '(199)', 'Wind mills damaged by theft and closed plants ₹169 cr; new labour codes ₹30 cr'],
      ['Tax', '295', '425', '(461)', 'FY26: current ₹454 cr, deferred −₹127 cr, earlier years −₹788 cr (assessments after insolvency)'],
      { hl: true, cells: ['**Net profit**', '**{{A.pat.9|num}}**', '**{{A.pat.10|num}}**', '**{{A.pat.11|num}}**', 'No minorities (subsidiaries wholly owned)'] },
      ['EPS (₹): reported / before one-offs', '7.05 / 7.04', '11.97 / 11.97', '16.68 / 10.68', 'Post-bonus basis (2:1, Sep-2025)'],
    ], source: 'Screener.in; AR FY25 and FY26 consolidated statements and notes 21, 26-29, 35' } },
    { callout: '**Our view:** strip out the tax credit and FY26 earnings fell ~11%; this is still mostly a commodity refiner with a growing FMCG arm, and earnings follow oil prices and duties more than anything management does. We forecast revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for FY27-29E (~15% a year from FY26\'s ₹10.7 before one-offs): FMCG margins recovering from Q1FY27\'s 6.5%, edible oils inside the 2-4% band, and no further tax credits.' },
  ],
};

const margins = {
  id: 'margins', nav: 'Margins & costs', kicker: 'Profitability', title: 'Margins: edible oils swing between a loss and 6%, FMCG between 9% and 18%; Q1FY27 showed both sides at once',
  blocks: [
    { p: `Edible-oil margins depend on what happens to prices between buying and selling. When the government raised import duties in Sep-2024, oil already in stock became more valuable and the segment's EBITDA margin rose to 4.6% in FY25; when prices crashed in FY24 it fell to 0.5% (a segment loss after depreciation). FY26 came in at 2.6%. Q1FY27 was 5.2% because Patanjali holds "long positions" (stocks bought ahead) and oil prices rose with the West Asia conflict and a late monsoon. The 24-Sep-2026 duty cut works the other way. FMCG margins depend on mix: HPC (~19% in Q1FY27), Nutrela (18%+) and biscuits (15%) are good businesses; staples (atta, pulses, rice) lost ₹59 cr in Q1FY27 after an inventory write-down on pulses and input inflation, pulling the FMCG margin down to 6.5% from 10.8% in FY26.` },
    { pair: [
      { type: 'line', title: 'Quarterly EBITDA margin: 3.7-6.2% over the last nine quarters', unit: 'EBITDA margin on revenue (%), Screener basis', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.ebitda / q.revenue * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 0, max: 8, source: 'Screener.in quarterly results (consolidated; standalone before FY25)' },
      { type: 'column', title: 'Segment EBITDA margin: oils volatile, FMCG diluted by staples and HPC integration', unit: 'Segment result + segment D&A, % of segment revenue (edible oils gross of inter-segment sales)', x: SA.map(a => a.fy), series: [{ name: 'Edible oils', values: SA.map(a => a.eoEbitdaPct), fmt: 'pct' }, { name: 'FMCG', values: SA.map(a => a.fmcgEbitdaPct), fmt: 'pct' }], labels: 'all', source: 'AR FY23, FY25, FY26 segment notes' },
    ] },
    { callout: '**Why we model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}:** edible oils 3.5% / 3.3% / 3.5% (Q1\'s 5.2% then an inventory hit from the duty cut; guidance "a little below 4%" in a 2-4% band) and FMCG 9.2% / 10.5% / 11.3% from our line build (foods 3% → 6%, biscuits 14%, Nutrela 17%, HPC 18% → 19%), below the FMCG guidance of +12-15% EBITDA growth in FY27 because foods start the year loss-making. Each 1pp of FY28E edible-oil margin is ~₹350 cr of EBITDA, ~₹2.4 of EPS (~18%): that is the swing factor.' },
  ],
};

module.exports = { financials, margins, RD, SG, C, n, pct };
if (require.main === module) require('./PATANJALI.partA2').write();
