// Authoring source for the National Stock Exchange of India (NSE; app symbol 544937, BSE scrip code) initiating-coverage report
// (as of 30-Sep-2026, Q1FY27 basis). Part A (this file + 544937.partA2.js): chapters built on reported financials (Screener,
// consolidated = RHP restated consolidated; Dec-2025 quarter derived in 544937.patch.js). Part B (544937.research.js + part2-6,
// shared 544937.ctx.js / ctx2) adds the research chapters.
// Usage: node src/model.js 544937, node tools/authoring/544937.js, node src/model.js 544937
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', '544937', 'research');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('544937: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'RHP dated 10-Sep-2026 (restated consolidated financials), Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue doubled in four years (FY22-26), then fell 3% in FY26 as SEBI\'s derivatives rules bit; profit is noisy with one-offs',
  blocks: [
    { p: 'NSE\'s numbers fall into two periods. **FY22-25: the options boom.** Revenue from operations went from ₹8,313 cr to ₹17,141 cr as retail traders piled into weekly index options; transaction charges were ~80% of revenue and options alone ~60%. **FY26: the reset.** SEBI allowed each exchange only one weekly index expiry (from Nov-2024), moved NSE to Tuesdays and BSE to Thursdays (from Sep-2025). NSE\'s average daily options premium fell 8% to ₹57,662 cr and its share of the market fell from 87% to 75%; revenue fell 3% to ₹16,601 cr. Q1FY27 recovered: revenue ₹4,560 cr (+13%) on busier cash and options markets, though the options share slipped again to 68.5%.' },
    { p: '**Profit needs cleaning.** Reported profit swings with one-offs: a ₹1,500 cr extra contribution to the Core Settlement Guarantee Fund (FY24), SEBI settlement fees (₹73 cr in FY24, ₹670 cr in FY25, ₹1,432 cr in FY26, mostly the colocation and dark-fibre cases), gains on selling stakes in associates (₹1,209 cr in FY25; ₹1,201 cr in FY26 from the NSDL IPO), interest on tax refunds and a new labour-code charge. NSE\'s own "normalised" profit before tax, which takes these out, was ₹12,675 cr (FY24), ₹14,914 cr (FY25) and ₹14,121 cr (FY26): a steadier picture of a business that grew fast and then paused.' },
    { pair: [
      { type: 'column', title: 'Revenue: doubled FY22-25, −3% in FY26', unit: 'Revenue from operations, consolidated (₹ crore)', x: 'fin.labels', from: 'FY22', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', highlight: 'FY26', source: SRC.co },
      { type: 'column', title: 'Reported profit: one-offs in every year', unit: 'Net profit, consolidated (₹ crore)', x: 'fin.labels', from: 'FY22', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', highlight: 'FY26', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: ~77% before one-offs', unit: 'EBITDA ÷ revenue from operations (%, Screener basis; FY24 and FY26 include settlement and SGF charges)', x: 'fin.labels', from: 'FY22', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 50, max: 85, source: SRC.co },
      { type: 'column', title: 'Other income: interest on ~₹27,000 cr of its own cash', unit: 'Other income incl. associates and stake-sale gains (₹ crore)', x: 'fin.labels', from: 'FY22', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** a toll road on Indian trading whose traffic is set by SEBI. We expect revenue +{{F.salesGrowth.0|pct}} in FY27E and +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} after, EBITDA margin {{F.ebitdaMargin.0|pct}} with no new settlements, and EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}} (FY27-29E; FY26 reported ₹{{A.eps.4|n2}}).' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'Little capital needed, an ROE of ~33%, and ~80% of profit paid out',
  blocks: [
    { p: 'An exchange needs data centres, software and a settlement guarantee fund, not factories. Gross fixed assets were ₹5,077 cr at Mar-2026 (Screener) and cash capex ₹1,740 cr in FY26 and ₹1,275 cr in FY25 (buildings, colocation racks, technology); there is no debt, only ₹412 cr of lease liabilities. Cash from operations (₹23,836 cr in FY26) is not a measure of the business: it swings with the margin money and settlement obligations that members park with NSE Clearing (₹15,880 cr at Mar-2025, ₹30,147 cr at Mar-2026). NSE paid a final dividend of **₹35 a share for both FY25 and FY26** (₹8,663 cr each year; 71% and 84% of EPS) and ₹18 (bonus-adjusted) for FY24. ROE was 33% in FY26 and 45% in FY25 (company basis).' },
    { pair: [
      { type: 'column', title: 'ROE: 30-45% even with ~₹27,000 cr of cash', unit: 'Net profit ÷ average net worth (%)', x: 'fin.labels', from: 'FY22', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Capex: technology and premises', unit: 'Capex (₹ crore, Screener cash flow; FY27-29E GAM)', x: 'fin.labels', from: 'FY22', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**The capital question.** By our arithmetic NSE\'s own net cash was ~₹26,900 cr at Mar-2026 (~₹109 a share), after taking out members\' margins, the Core SGF and other money it holds for others. SEBI\'s rules require minimum net worth at the exchange and the clearing corporation and contributions to the Core SGF, and settlements are paid from this cash (₹715 cr on 31-Jul-2026), so not all of it is free. At an 80% payout, cash grows only slowly; other income is ~14% of our FY27E pre-tax profit.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./544937.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, '544937.research.js')) ? require('./544937.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: '544937', listing: 'BSE: 544937 (NSE is listed on BSE only)', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
