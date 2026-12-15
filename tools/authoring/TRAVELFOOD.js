// Authoring source for the Travel Food Services initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + TRAVELFOOD.partA2.js): chapters built on reported financials (Screener, consolidated; TRAVELFOOD.patch.js drops
// Mar-2016 and FY20-22, which carry no Ind AS 116 lease accounting, and puts Net Profit on the owners' basis). Part B
// (TRAVELFOOD.research.js + part2-6, shared TRAVELFOOD.ctx.js / ctx2.js) adds the research chapters. Usage: node tools/authoring/TRAVELFOOD.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'TRAVELFOOD', 'research');
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'TRAVELFOOD.json'), 'utf8'));
const SRC = { co: 'Company filings (RHP, AR FY26, quarterly decks), Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit to owners up from ₹244 cr (FY23) to ₹441 cr (FY26) while reported revenue went sideways: the joint ventures explain the gap',
  blocks: [
    { p: 'Read the reported numbers with care. **Revenue fell 2% in FY26** (₹1,688 cr to ₹1,648 cr) only because Semolina Kitchens, which runs Mumbai and the Adani airports, became a 24.99% joint venture in October 2024; on the company\'s adjusted basis revenue rose 13.9%. **Profit kept growing** because TFS now takes its share of Semolina\'s profit (₹56 cr in FY26) below EBITDA, and because the cash pile earns interest. **Margins are high for food service** (EBITDA 39.4% in FY26) because the lounges are paid for by banks and card networks per visit, and because Ind AS 116 moves the fixed part of the rent (the minimum guarantee) out of EBITDA into depreciation and interest. On the old basis, after all lease payments, FY26 EBITDA would be about ₹495 cr, a 30% margin (our arithmetic: ₹648.5 cr less ₹153.8 cr of lease payments).' },
    { pair: [
      { type: 'column', title: 'Reported revenue: the Semolina step in FY25-26', unit: 'Revenue from operations, consolidated, as reported (₹ crore)', x: 'fin.labels', from: 'FY23', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'System-wide sales grew 25% in FY26', unit: 'Sales at all TFS outlets incl. joint ventures at 100% (₹ crore)', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'System-wide sales', values: [2008, 2564, 3214], fmt: 'num' }], labels: 'all', highlight: 'FY26', source: 'Q4FY26 deck p.12, p.34' },
    ] },
    { pair: [
      { type: 'column', title: 'Share of joint ventures: from ₹47 cr to ₹66 cr', unit: 'Share of profit of joint ventures and associates, after tax (₹ crore)', x: ['FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'Share', values: [47.3, 66.4, 8.0, 11.6], fmt: 'num' }], labels: 'all', source: 'AR FY26 p.220, p.261; Q1FY27 results via Trendlyne' },
      { type: 'hbar', title: 'Where FY26 profit before tax came from', unit: '₹ crore', x: ['EBITDA', 'Depreciation', 'Finance costs', 'Other income', 'Joint ventures', 'Profit before tax'], series: [{ name: '₹ cr', values: [648.5, -150.5, -63.9, 94.9, 66.4, 595.5], fmt: 'num' }], labels: 'all', highlight: 'Profit before tax', source: 'AR FY26 p.220' },
    ] },
    { callout: '**Our view:** the operating engine is strong (EBITDA +21% in FY26 on the adjusted basis) and the balance sheet is cash-rich. But ~27% of FY26 profit before tax came from other income and the ventures, and the Delhi T3 contract moves out of the consolidated accounts in October 2026. We expect EPS of ₹{{F.eps.0|n2}} in FY27E (+{{F.epsGrowth.0|pct}}) and only +{{F.epsGrowth.1|pct}} in FY28E.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'Light capex, high returns, a growing cash pile: ROE ~35%, and ₹970 cr of cash with no debt',
  blocks: [
    { p: 'TFS does not own airports or buildings: it fits out space under concessions. Cash capex was only ₹39 cr in FY26 and is guided at ₹50-60 cr a year, including FY27. The bigger outflow is the rent itself: ₹153.8 cr of lease payments in FY26 (₹123.7 cr principal, ₹30.1 cr interest), plus ₹258 cr of variable concession fees and short rents inside other expenses. Cash from operations fell to ₹393 cr in FY26 from ₹515 cr because receivables rose by ₹177 cr (lounge income from banks and card networks is paid later). The company paid ₹10.25 a share for FY26 (31% of EPS). We treat lease principal as capex: ₹{{F.capex.0|num}} / {{F.capex.1|num}} / {{F.capex.2|num}} cr in FY27-29E.' },
    { pair: [
      { type: 'column', title: 'Cash from operations and capex', unit: '₹ crore (Screener; capex excludes lease payments)', x: 'A.labels', from: 'FY23', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Return on equity: high, and diluted by the cash pile', unit: 'Profit to owners ÷ average net worth (%)', x: [...M.annual.labels.slice(1), ...M.forecast.F.years], series: [{ name: 'ROE', values: [...M.annual.roe.slice(1), ...M.forecast.F.roe].map(v => Math.round(v * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'FY26', source: 'Screener.in; GAM estimates (owners\' profit; net worth incl. minorities)' },
    ] },
    { callout: '**The capital question is what to do with the cash.** ₹970 cr at Jun-2026 (no debt), growing by ₹250-370 cr a year after dividends on our numbers. It earns ~6.5% before tax. Uses so far: Noida, new terminals, small stakes in new ventures (UAE, Indonesia, Hong Kong) and a ₹92.7 cr loan to SSP Malaysia, an associate controlled by SSP that has a negative net worth. A larger payout would lift returns; the company has not said what it plans.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./TRAVELFOOD.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'TRAVELFOOD.research.js')) ? require('./TRAVELFOOD.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'TRAVELFOOD', listing: 'NSE: TRAVELFOOD', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
