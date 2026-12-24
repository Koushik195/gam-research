// Authoring source for the Dabur India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + DABUR.partA2.js): chapters built on reported financials (Screener consolidated, Net Profit on the owners'
// basis via DABUR.patch.js; FY = April-March). Part B (DABUR.research.js + part2-6, shared DABUR.ctx.js) adds the research
// chapters, cover, rating and statement notes. Usage: node tools/authoring/DABUR.js (runs DABUR.mult.js first).
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'DABUR', 'research');
// As-of guard (TCS.js precedent): once the model moves past the 30-Sep-2026 initiation (results updates), leave the published text alone.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('DABUR: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Dabur annual reports; Screener.in (consolidated); GAM Research', est: 'Company, GAM Research estimates' };
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const SA = SG.annual, SQ = SG.quarterly, F6 = C.fy26, F5 = C.fy25, DV = C.dividends.rows;
const n = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => Math.round(a / b * 1000) / 10;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Five lost years for earnings: revenue +6.6% a year since FY21, EPS only +2.2%; FY26-27 is the first sustained pick-up',
  blocks: [
    { p: `Dabur's revenue rose from ₹9,562 cr in FY21 to ₹13,193 cr in FY26 (6.6% a year), but owners' EPS moved only from ₹9.58 to ₹10.69 (2.2% a year). Three things ate the growth. First, margins: the EBITDA margin fell from ~21% (FY21-22) to 18-19% (FY23-26) as inflation in FY22-23 was only partly priced and the beverages business lost money in bad summers. Second, the Badshah acquisition (FY23) added revenue but also ~₹87 cr a year of brand amortisation and ₹26-31 cr of minority losses. Third, FY25 was a reset year: Dabur cut trade inventory in general trade, revenue grew 1.3% and EPS fell 4%. FY26 turned: revenue +5.0% with India volumes improving each quarter after the GST cut (−1% in Q1FY26 to 6% in Q4FY26), and Q1FY27 delivered +10.6% revenue and +15% profit, the best in three years.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹9,562 cr (FY21) to ₹13,193 cr (FY26); ₹{{F.sales.2|num}} cr in FY29E', unit: 'Revenue from operations (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY17', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
      { type: 'line', title: 'EBITDA margin: ~21% in FY20-22, 18-19% since; we model {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY17', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 14, max: 24, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹9.6 (FY21) to ₹10.7 (FY26), then ~10% a year on our numbers', unit: 'EPS (₹, owners); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.est },
      { type: 'hbar', title: 'Where each rupee of FY26 revenue went', unit: 'FY26, % of revenue from operations (consolidated)', x: ['Materials and traded goods', 'Employees', 'Advertising and publicity', 'Other expenses', 'Operating profit (EBITDA)'], series: [{ name: 'Share', values: [pct(F6.materials, F6.revenue), pct(F6.employee, F6.revenue), pct(F6.adSpend, F6.revenue), pct(F6.otherExp, F6.revenue), pct(F6.opProfit, F6.revenue)], fmt: 'pct' }], labels: 'all', highlight: 'Operating profit (EBITDA)', source: 'AR FY26 consolidated P&L and MD&A table 1' },
    ] },
    { exhibit: { type: 'table', title: 'FY24 → FY26: the P&L (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Note'], wide: [4], rows: [
      ['Revenue from operations', '{{A.sales.9|num}}', '{{A.sales.10|num}}', '{{A.sales.11|num}}', 'FY25 +1.3% (trade inventory correction); FY26 +5.0% (India volume recovery after the GST cut)'],
      ['EBITDA (Screener)', '{{A.ebitda.9|num}}', '{{A.ebitda.10|num}}', '{{A.ebitda.11|num}}', 'Margin 19.3% → 18.4% → 18.6%; gross margin 48.0% → 48.3% (company)'],
      ['Other income', '{{A.otherIncome.9|num}}', '{{A.otherIncome.10|num}}', '{{A.otherIncome.11|num}}', 'Mostly treasury; FY26 also a ₹16 cr property gain, net of the ₹15 cr labour-code charge (Screener)'],
      ['Depreciation and amortisation', '{{A.dep.9|num}}', '{{A.dep.10|num}}', '{{A.dep.11|num}}', 'Includes ₹87.48 cr a year of Badshah brand amortisation'],
      ['Finance cost', '{{A.interest.9|num}}', '{{A.interest.10|num}}', '{{A.interest.11|num}}', 'NCDs, working-capital loans abroad, leases'],
      ['Minorities (added to owners\' profit)', '31', '27', '26', 'Badshah\'s 49% partners share its loss after brand amortisation'],
      { hl: true, cells: ['**Net profit (owners)**', '**{{A.pat.9|num}}**', '**{{A.pat.10|num}}**', '**{{A.pat.11|num}}**', 'FY26 after a ₹15.05 cr labour-code exceptional charge'] },
      ['EPS (₹)', '{{A.eps.9|n1}}', '{{A.eps.10|n1}}', '{{A.eps.11|n1}}', '177.4 cr shares; ESOP issues add ~0.1% a year'],
    ], source: 'Screener.in; AR FY25-26 consolidated statements and notes 35, 39, 51, 54, 70' } },
    { callout: '**Our view:** Dabur is a ₹13,000 cr business whose profit barely grew for five years while the stock was priced for 12-15% growth. The FY26-27 recovery is real (volumes, share gains in hair oils and toothpaste, beverages back after rain) but FY27 growth is price-led in an inflationary year. We forecast revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for FY27-29E: ~10% a year, in line with the street.' },
  ],
};

const margins = {
  id: 'margins', nav: 'Input costs, A&P & margins', kicker: 'Profitability', title: 'Margins: crude, sugar and herbs set the gross margin; advertising and the summer portfolio set the rest',
  blocks: [
    { p: `Materials and traded goods cost ₹${n(F6.materials)} cr in FY26, ${pct(F6.materials, F6.revenue)}% of revenue (gross margin 48.3%, up 30bp). The main inputs are crude-linked (light liquid paraffin for hair oils, plastic bottles, tubes and laminates), agricultural (honey, amla, herbs, sugar for glucose, fruit pulp and concentrate for juices, spices for Badshah) and edible oils for the culinary range. In FY26 inflation was moderate (~6%, management) and Project Samriddhi saved ₹87 cr. That changed in March 2026: the Middle East war pushed input inflation to ~10% (May-2026) and ~8% (July-2026). Dabur took ~4% of price in Q1FY27 and planned a second round; hair-oil prices alone rose ~10%. Advertising was ₹${n(F6.adSpend)} cr (${pct(F6.adSpend, F6.revenue)}% of revenue, ₹${n(F5.adSpend)} cr in FY25), with digital now 36% of spend. Margins follow the seasons: Q4 (Jan-Mar) is the weakest quarter (15.2% in Q4FY26) because beverages carry low gross margins and Chyawanprash is out of season; Q3 (Oct-Dec) is the strongest.` },
    { pair: [
      { type: 'line', title: 'Quarterly: gross margin 47-49%, EBITDA margin swings 15-21% with the seasons', unit: '% of revenue', x: SQ.slice(4).map(q => q.q), series: [{ name: 'Gross margin (company)', values: SQ.slice(4).map(q => q.grossMarginPct ?? null), fmt: 'pct' }, { name: 'EBITDA margin (Screener)', values: SQ.slice(4).map(q => q.ebitdaMarginPct), fmt: 'pct' }], labels: 'all', min: 10, max: 52, source: 'Emkay (company data, 30-Jul-2026); Screener.in' },
      { type: 'column', title: 'Advertising: 5.9-7.3% of revenue a quarter', unit: 'Advertising and publicity, % of revenue', x: SQ.slice(4).map(q => q.q), series: [{ name: 'A&P', values: SQ.slice(4).map(q => q.adPct), fmt: 'pct' }], labels: 'all', source: 'Emkay (company data); AR FY26' },
    ] },
    { exhibit: { type: 'table', title: 'Segment margins: Consumer Care carries the group; Food has slipped (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Consumer Care revenue', n(SA[0].ccbRev), n(SA[1].ccbRev), n(SA[2].ccbRev), '+10.9% YoY'],
      ['Consumer Care EBITDA margin (EBIT margin)', `${pct(SA[0].ccbEbitda, SA[0].ccbRev)}% (${pct(SA[0].ccbEbit, SA[0].ccbRev)}%)`, `${pct(SA[1].ccbEbitda, SA[1].ccbRev)}% (${pct(SA[1].ccbEbit, SA[1].ccbRev)}%)`, `${pct(SA[2].ccbEbitda, SA[2].ccbRev)}% (${pct(SA[2].ccbEbit, SA[2].ccbRev)}%)`, 'EBIT 24.1% (−36bp)'],
      ['Food revenue', n(SA[0].foodRev), n(SA[1].foodRev), n(SA[2].foodRev), '+6.2% YoY'],
      ['Food EBITDA margin (EBIT margin)', `${pct(SA[0].foodEbitda, SA[0].foodRev)}% (${pct(SA[0].foodEbit, SA[0].foodRev)}%)`, `${pct(SA[1].foodEbitda, SA[1].foodRev)}% (${pct(SA[1].foodEbit, SA[1].foodRev)}%)`, `${pct(SA[2].foodEbitda, SA[2].foodRev)}% (${pct(SA[2].foodEbit, SA[2].foodRev)}%)`, 'EBIT 14.0% (+326bp)'],
      ['Unallocated corporate cost (EBITDA basis)', '(469)', '(524)', '(585)', ''],
      { hl: true, cells: ['**Group EBITDA margin (Screener)**', '**19.3%**', '**18.4%**', '**18.6%**', '**19.7%**'] },
    ], source: 'AR FY25-26 consolidated note 51 (segment EBITDA = segment result + segment D&A); Q1FY27 segment growth and EBIT margins from PL (29-Jul-2026)' } },
    { callout: '**Why we model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}:** management wants FY27 margins above FY26 (18.6%) despite 8-10% inflation, by pricing, grammage, Samriddhi savings and trimming trade spend. Q1 held (19.7%, +10bp), but a second price round, a weaker rupee and another round of crude-linked costs make H2 harder. We hold Consumer Care at 24.7% in FY27E and let it rise to 25.3%, and lift Food from 15.7% to 16.3-16.7% as beverages recover and Badshah scales. Each 1pp of FY28E EBITDA margin is ~₹{{F.sales.1|num}} cr × 1% ≈ ₹157 cr of EBITDA, ~₹0.69 of EPS (~5%).' },
  ],
};

module.exports = { financials, margins, RD, SRC, C, SG, SA, SQ, DV, n };
Object.assign(module.exports, require('./DABUR.partA2'));

if (require.main === module) {
  if (require('./DABUR.mult').syncMult().changed) require('child_process').execSync('node src/model.js DABUR', { cwd: path.join(__dirname, '..', '..'), stdio: 'inherit' });
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'DABUR.research.js')) ? require('./DABUR.research') : null;
  const base = { financials: P.financials, margins: P.margins, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'DABUR', listing: 'NSE: DABUR · BSE: 500096', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer Staples',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(base) : Object.values(base),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
