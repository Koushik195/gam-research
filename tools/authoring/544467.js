// Authoring source for the NSDL (National Securities Depository; app symbol 544467, BSE-only listing) initiating-coverage report
// (as of 30-Sep-2026, Q1FY27 basis). Part A (this file + 544467.partA2.js): chapters built on reported financials (Screener,
// consolidated; 544467.patch.js adds the BSE close of 30-Sep-2026). Part B (544467.research.js + part2-6, shared 544467.ctx.js /
// ctx2.js) adds the research chapters. Usage: node tools/authoring/544467.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', '544467', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/544467.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('544467: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co:'Company filings (AR FY26, quarterly decks), Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit doubled in five years (₹189 cr FY21 to ₹380 cr FY26), but the last two years grew 11-12% while costs ran ahead',
  blocks: [
    { p: 'Read NSDL\'s consolidated numbers in two layers. **The depository** (the listed company itself) earned ₹705 cr of revenue in FY26 at a segment EBITDA margin of 54% and made ₹361 cr of profit, 95% of the group\'s. **The payments bank** booked ₹747 cr of revenue, almost half of the group\'s, at a 4% margin: most of it is commission on cash withdrawals and payments that it passes on to its agents ("business and remittance expenses", ₹638 cr in FY26). That is why consolidated revenue looks like it grew 31% in the twelve months to Jun-2026 while profit grew 10%, and why the consolidated EBITDA margin (28% in FY26, about 20% in Q1FY27) says little about the business. **Other income** (₹130 cr in FY26, a quarter of profit before tax) is interest and fund gains on ~₹3,000 cr of cash and investments, a third of which is customers\' and states\' money (see Balance sheet).' },
    { pair: [
      { type: 'column', title: 'Revenue: the bank swings the total', unit: 'Revenue from operations, consolidated (₹ crore)', x: 'fin.labels', from: 'FY22', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Profit: steadier, ~12% a year lately', unit: 'Net profit, consolidated (₹ crore)', x: 'fin.labels', from: 'FY22', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'stacked', title: 'Segment EBITDA: the depository is almost all of it', unit: 'Segment result + segment depreciation (₹ crore)', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'Depository', values: [243, 332, 378], fmt: 'num' }, { name: 'NDML', values: [34, 32, 25], fmt: 'num' }, { name: 'Payments bank', values: [8, 11, 31], fmt: 'num' }], minLabel: 10, source: 'AR FY25 p.233, AR FY26 p.262 (segment notes); GAM arithmetic' },
      { type: 'hbar', title: 'Where FY26 profit before tax came from', unit: '₹ crore', x: ['Depository', 'NDML', 'Payments bank', 'Interest income', 'Other unallocable income (net)', 'Finance cost', 'Profit before tax'], series: [{ name: '₹ cr', values: [348.8, 17.0, 20.6, 104.7, 21.2, -6.7, 505.5], fmt: 'num' }], labels: 'all', highlight: 'Profit before tax', source: 'AR FY26 p.262 (segment results after segment depreciation; unallocable line is net of unallocable costs and the associate)' },
    ] },
    { callout: '**Our view:** the depository is a high-margin annuity business that grew revenue 14% and profit 12% in FY26 in a poor market. The group story is muddied by a bank that adds revenue but little profit, and by a year of front-loaded hiring and technology spend. We expect EPS of ₹{{F.eps.0|n2}} in FY27E (+{{F.epsGrowth.0|pct}}), then +{{F.epsGrowth.1|pct}} and +{{F.epsGrowth.2|pct}} as cost growth slows.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'Light capex, a 17% ROE held down by cash, and a 21% payout',
  blocks: [
    { p: 'NSDL needs little capital: capex was ₹124 cr in FY26 (₹110 cr in the depository, mostly the technology refresh) against cash from operations of ₹713 cr. Operating cash flow looks larger than profit because customer deposits and money collected for others (stamp duty, security deposits) flow through it; we treat those as liabilities, not shareholders\' cash. ROE is only ~17% because equity of ₹2,370 cr sits mostly in treasury investments earning ~5% before tax; the depository\'s own return on the capital it uses is far higher. The dividend was ₹4 a share for FY26 (21% of EPS). We assume capex of ₹{{F.capex.0|num}} / {{F.capex.1|num}} / {{F.capex.2|num}} cr in FY27-29E and the same 21% payout, so cash keeps piling up.' },
    { pair: [
      { type: 'column', title: 'Cash from operations and capex', unit: '₹ crore (Screener; cash flow includes third-party deposits)', x: 'A.labels', from: 'FY22', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'ROE: steady at 16-19%, diluted by the cash pile', unit: 'Net profit ÷ average net worth (%)', x: 'fin.labels', from: 'FY22', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', highlight: 'FY26', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**The capital question.** About ₹2,110 cr of cash and investments belong to shareholders at Mar-2026 (after ₹938 cr of third-party money), roughly 14% of the market value. NSDL has no stated payout policy. A market-infrastructure company is expected to hold a cushion, and a growing payments bank may need capital, but a higher payout would lift the ROE. Management has not said it plans one.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./544467.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, '544467.research.js')) ? require('./544467.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: '544467', listing: 'BSE: 544467 (NSDL)', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
