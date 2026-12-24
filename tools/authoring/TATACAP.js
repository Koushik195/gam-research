// Authoring source for the Tata Capital initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js), Screener consolidated (the NBFC plus Tata Capital Housing Finance).
// Part A (this file): chapters built on reported financials + the main writer. Part B (TATACAP.research.js +
// part2-6, shared TATACAP.ctx.js) adds the research chapters. FY25 onwards includes Tata Motors Finance.
// Usage: node tools/authoring/TATACAP.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'TATACAP', 'research');
const SRC = { co: 'Company presentations and Annual Report FY2025-26, Screener.in (consolidated), GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit has quadrupled since FY21; ROE has slipped from 21% to 12% as equity piled in',
  blocks: [
    { p: 'Tata Capital\'s attributable profit rose from ₹1,126 cr in FY21 to ₹4,846 cr in FY26 and its AUM from ₹73,935 cr to ₹2,77,275 cr. Two things make the path hard to read. First, FY25 onwards includes Tata Motors Finance (TMFL), merged in May-2025 with effect from 1-Apr-2024: it added ~₹33,500 cr of vehicle loans and lifted the loss rate (credit cost 1.4% in FY25 vs 0.4% in FY24). Second, equity was raised again and again: rights issues in FY23-FY26 (the last ₹1,752 cr at ₹343 in Jul-2025), 18.4 cr shares for TMFL and the ₹6,846 cr IPO in Oct-2025. ROE fell from 20.9% in FY23 (our calculation) to 12.3% in FY26 while profit kept growing. Q1FY27 was the best quarter yet: PAT ₹1,547 cr (+56%), ROE 13.7%.' },
    { pair: [
      { type: 'column', title: 'Net profit: ~₹1,100 cr in FY21, ₹4,846 cr in FY26', unit: 'Net profit attributable to owners (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.patAttrib', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: 21% at the FY23 peak, 12% after the raises, ~15% by FY29E', unit: 'Return on average equity (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 24, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Net interest income: up 3.6x since FY21', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'Credit cost: 0.4% before TMFL, 1.45% with it, ~1% now', unit: 'Provisions ÷ average AUM (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'n2' }], labels: 'all', min: 0, max: 2, source: SRC.est },
    ] },
    { callout: '**Our view:** Tata Capital earns a thin margin (NIM ~5% on AUM) on a mostly prime book, runs it cheaply (costs ~2.3% of AUM) and loses little (~1%). What is left is an ROA of ~2% on assets, levered ~6-7x: an ROE in the low-to-mid teens. We forecast EPS growth of {{F.epsGrowth.0|pct}} / {{F.epsGrowth.1|pct}} / {{F.epsGrowth.2|pct}} for FY27-29E and ROE of {{F.roe.0|pct}} → {{F.roe.2|pct}}: better, but short of management\'s 17-18% by FY28.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹2.9 lakh crore balance sheet, funded 5.2:1 by debt after the IPO',
  blocks: [
    { p: 'At Mar-2026 Tata Capital had ₹2,90,504 cr of assets: ₹2,68,203 cr of loans (net of provisions), ₹9,508 cr of investments and ₹12,792 cr of other financial assets including cash. They were funded by ₹45,861 cr of net worth (including ₹1,203 cr of perpetual "instruments entirely equity in nature"), ₹1,246 cr of minority interest in the housing subsidiary, ₹2,35,977 cr of borrowings and ₹7,419 cr of other liabilities. Borrowings were 5.2x net worth, down from 6.3x a year earlier because of the IPO and rights money. By Jun-2026 borrowings were 5.3x and the CFO expects ~6.2-6.3x as the book grows.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['AUM', '{{fin.aum.1|num}}', '{{fin.aum.3|num}}', '{{fin.aum.4|num}}', '{{fin.aum.5|num}}'],
      ['Shareholders\' equity (net worth)', '{{A.netWorth.1|num}}', '{{A.netWorth.3|num}}', '{{A.netWorth.4|num}}', '{{A.netWorth.5|num}}'],
      ['Borrowings', '{{A.borrowings.1|num}}', '{{A.borrowings.3|num}}', '{{A.borrowings.4|num}}', '{{A.borrowings.5|num}}'],
      ['Cash and investments', '{{fin.liquidity.1|num}}', '{{fin.liquidity.3|num}}', '{{fin.liquidity.4|num}}', '{{fin.liquidity.5|num}}'],
      ['Total assets', '{{A.totalAssets.1|num}}', '{{A.totalAssets.3|num}}', '{{A.totalAssets.4|num}}', '{{A.totalAssets.5|num}}'],
      ['Borrowings ÷ equity (x)', '{{fin.debtEquity.1|n2}}', '{{fin.debtEquity.3|n2}}', '{{fin.debtEquity.4|n2}}', '{{fin.debtEquity.5|n2}}'],
      ['Equity ÷ AUM (%)', '{{fin.equityToAum.1|pct}}', '{{fin.equityToAum.3|pct}}', '{{fin.equityToAum.4|pct}}', '{{fin.equityToAum.5|pct}}'],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Equity jumped in FY26 (IPO, rights, TMFL shares); debt carries the growth', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 20, source: SRC.est },
      { type: 'line', title: 'Cash flow is negative by design: loans grow faster than profit', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** a lender\'s operating cash flow is negative whenever its loan book grows, because new loans count as an operating outflow. What matters is whether equity keeps pace. Tata Capital pays out ~5% of profit, so equity grows ~14-16% a year against AUM growth of 20-22% in our forecast: borrowings rise from {{fin.debtEquity.5|n2}}x equity (FY26) to {{fin.debtEquity.8|n2}}x (FY29E), the level management targets. Beyond FY29E, growth at this pace needs new equity: management says it is capitalised until mid-2028.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Tata group 85.4%, a free float of under 15%',
  blocks: [
    { pair: [
      { type: 'column', title: 'Promoter holding unchanged at 85.4% since listing', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'all', min: 70, max: 90, lines: [{ v: 75, text: 'Ceiling for a 25% public float: 75%', color: '#b4232a' }], source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Foreign and domestic funds each hold only 4-5%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public (retail and others)', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format)',
  blocks: [
    { p: 'Screener\'s NBFC layout rebuilt into a lender income statement (consolidated). Total income = interest income + fees, investment and other operating income; interest income = reported NII + finance cost. Operating expenses include depreciation. Provisions = impairment on financial instruments. Ratios are on AUM (company net AUM). FY25 onwards includes Tata Motors Finance, so FY25 growth rates are not like-for-like. Net profit is after minority interest (attributable to owners); book value per share uses the shares in issue each year (421.7 cr at Mar-2026, net of ESOP-trust shares).' },
    { statement: { title: 'Lender P&L and balance sheet, FY21–FY29E', rows: [
      { key: 'aum', name: 'AUM (year-end)', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'sales', name: 'Total income' },
      { key: 'interest', name: 'Interest expense' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'feeIncome', name: 'Fees, investment and other operating income' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'ppop', name: 'Pre-provision operating profit' },
      { key: 'provisions', name: 'Loan losses & provisions', flag: { type: 'pct', th: 40 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'patAttrib', name: 'Net profit (attributable)', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹, Screener basis)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth', flag: { type: 'pct', th: 30 } },
      { key: 'borrowings', name: 'Borrowings' },
      { key: 'nim', name: 'NIM (NII ÷ average AUM) %', fmt: 'pct', flag: { type: 'bps', th: 30 } },
      { key: 'creditCost', name: 'Credit cost (provisions ÷ average AUM) %', fmt: 'n2', flag: { type: 'bps', th: 40 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 200 } },
    ], source: 'Company (AUM, provisions), Screener.in (consolidated), GAM Research estimates FY27-29E' } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener NBFC layout)', rows: [
      { key: 'sales', name: 'Total income', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'interest', name: 'Interest expense' },
      { key: 'expenses', name: 'Opex excl. depreciation + provisions', yoy: true, flag: { type: 'pct', th: 20 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (before minority interest)', hl: true, yoy: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ], source: 'Screener.in (consolidated), company results' } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'TATACAP.research.js')) ? require('./TATACAP.research') : null;
  const report = {
    symbol: 'TATACAP', listing: 'NSE: TATACAP · BSE: 544574', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (NBFCs)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
