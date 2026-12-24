// Authoring source for the MCX (Multi Commodity Exchange of India) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + MCX.partA2.js): chapters built on reported financials (Screener, consolidated, split-adjusted for the 1:5
// split of Jan-2026). Part B (MCX.research.js + part2-6, shared MCX.ctx.js / ctx1 / ctx2) adds the research chapters.
// Usage: node src/model.js MCX, node tools/authoring/MCX.js, node src/model.js MCX
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'MCX', 'research');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('MCX: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company filings (AR FY26, quarterly decks), Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up six-fold and profit up sixteen-fold in two years (FY24-26) as options volumes and bullion prices soared',
  blocks: [
    { p: 'MCX\'s numbers fall into three periods. **FY21-23: flat.** Revenue stayed at ₹367-514 cr and profit fell from ₹225 cr to ₹149 cr as the exchange paid more and more to its old software vendor (63 moons) while the new TCS-built platform was delayed. **FY24: the trough.** Profit fell to ₹83 cr (EBITDA margin 9%) on the vendor contract extensions, with losses in two quarters; the new platform went live in Oct-2023. **FY25-26: the boom.** Options on commodity futures, cheap to trade, drew millions of retail traders: average daily premium turnover went from ₹1,698 cr (FY24) to ₹6,534 cr (FY26), while record gold and silver prices lifted futures turnover too. Revenue reached ₹2,302 cr in FY26 (+107%), profit ₹1,332 cr (+138%), EBITDA margin 71%. Costs are mostly fixed (people, technology, the regulator\'s fee and the settlement guarantee fund), so most of each extra rupee of fees falls to profit.' },
    { pair: [
      { type: 'column', title: 'Revenue: six-fold since FY24', unit: 'Revenue from operations, consolidated (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: from ₹83 cr to ₹1,332 cr', unit: 'Net profit, consolidated (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', highlight: 'FY24', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 9% in FY24, 71% in FY26', unit: 'EBITDA ÷ revenue from operations (%)', x: 'fin.labels', from: 'FY21', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 80, source: SRC.co },
      { type: 'column', title: 'Other income: interest on own and client money', unit: 'Other income (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** an operating-leverage machine on commodity volatility and retail options trading. FY26 was an exceptional year (futures ADT reached ₹90,200 cr in Q4FY26, more than twice Q1FY26\'s ₹40,547 cr, as geopolitics and record bullion prices drove trading). We expect revenue +{{F.salesGrowth.0|pct}} in FY27E and +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} after; EPS ₹{{F.eps.0|n2}} in FY27E (+{{F.epsGrowth.0|pct}}), then +{{F.epsGrowth.1|pct}} and +{{F.epsGrowth.2|pct}}.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'Little capital needed, an ROE of 56% in FY26, and a payout cut to ~15%',
  blocks: [
    { p: 'An exchange needs servers, software and a regulator-mandated settlement guarantee fund, not factories. Fixed and intangible assets were ₹417 cr at Mar-2026, plus ₹31 cr of capital work in progress and there is no debt. Cash from operations in Screener (₹3,035 cr in FY26) is inflated by client money: trading margins that members park with the clearing corporation rose from ₹1,055 cr to ₹2,301 cr in the year, and those are not shareholders\' cash (see the balance sheet chapter). On the company\'s own basis the dividend for FY26 was **₹8 a share, 15.3% of EPS** (₹6 split-adjusted for FY25, ~27% of EPS); the payout fell as profit jumped. ROE was 56% in FY26 on an equity base of ₹2,848 cr; we assume a 15% payout, so equity and the interest-earning cash pile grow quickly.' },
    { pair: [
      { type: 'column', title: 'ROE: 6% in FY24, 56% in FY26', unit: 'Net profit ÷ average net worth (%)', x: 'fin.labels', from: 'FY21', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', highlight: 'FY26', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Capex: technology, small against revenue', unit: 'Capex (₹ crore, Screener cash flow; FY27-29E GAM)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**The capital question.** By our arithmetic MCX\'s own net cash was ~₹2,480 cr at Mar-2026 (₹97 a share) and grows to ~₹3,800 cr by Mar-2027E at a 15% payout. SEBI requires exchanges and clearing corporations to contribute to the settlement guarantee fund (₹164 cr charged in FY26) and to hold minimum net worth, so not all of it is free; the board has not set out a policy for the rest.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./MCX.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'MCX.research.js')) ? require('./MCX.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'MCX', listing: 'NSE: MCX · BSE: 534091', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
