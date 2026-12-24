// Authoring source for the Capri Global Capital initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js); AUM in the model = on-book loans (see assumptions.json _note).
// Part A (this file): chapters built on reported financials (Screener consolidated + company presentations).
// Part B (CGCL.research.js + part2-6, shared CGCL.ctx.js) adds the research chapters.
// Usage: node tools/authoring/CGCL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CGCL', 'research');
const SRC = { co: 'Company presentations (Q4FY26-Q1FY27), Annual Reports FY23 and FY26, Screener.in (consolidated), GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Four years of building, then two years of payoff: ROE from 7.5% to 16.5%, and 19-21% guided',
  blocks: [
    { p: 'Read Capri\'s last five years in two acts. **FY22-FY24, the build-out:** the company launched gold loans (2022), raised ₹1,440 cr in a rights issue (March 2023), and spent heavily on branches, people and technology; operating expenses rose from ₹254 cr to ₹911 cr and cost-to-income from 40% to 67%. Profit barely moved (₹204 cr in FY22, ₹279 cr in FY24) and ROE fell to ~7.5%. **FY25-FY26, the payoff:** the branches filled up, gold became the biggest book and fees (co-lending, car-loan and insurance commissions) doubled. Profit rose to ₹479 cr and then ₹949 cr, and ROE to 11.8% and 16.5%, despite a ₹2,000 cr QIP in June 2025.' },
    { pair: [
      { type: 'column', title: 'Net profit: tripled in two years', unit: 'Consolidated net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: from 7.5% to the high teens', unit: 'Return on average equity (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Net interest income has grown with the book', unit: 'Net interest income excl. fees (₹ crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'Cost-to-income: the build-out peak is behind it', unit: 'Operating expenses incl. car-loan payouts ÷ net total income (%), Screener basis', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Cost-to-income', ref: 'fin.costToIncome', fmt: 'pct' }], labels: 'all', min: 30, max: 80, source: `${SRC.est}. The company's own ratio (car-loan fees net) was 66.7% FY24, 49.4% FY26, 44.2% Q1FY27.` },
    ] },
    { callout: '**Our view:** the operating leverage is real: opex grew 28% in FY26 against net total income +56% (company basis). But part of the ROE jump is leverage: on-book loans were 3.9x net worth at Mar-2026, and we take them to ~{{F.leverage.2|n1}}x by FY29E without new equity. We forecast EPS of ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}} and ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹32,700 cr balance sheet, funded mostly by banks, with more equity than most lenders',
  blocks: [
    { p: 'At Mar-2026 Capri had ₹32,676 cr of assets: ₹28,150 cr of loans, ₹2,123 cr of cash and bank balances, ₹1,236 cr of investments and ₹1,167 cr of other assets. It was funded by ₹7,204 cr of equity, ₹24,112 cr of borrowings (₹21,839 cr from banks, ₹2,273 cr of debt securities) and ₹1,360 cr of other liabilities. Borrowings were 3.3x equity, low for a lender because of the June-2025 QIP. By Jun-2026 they were 3.7x (company).' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['On-book loans (our AUM)', '{{fin.aum.8|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Shareholders\' equity (net worth)', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Total assets', '{{A.totalAssets.8|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}'],
      ['Borrowings ÷ equity (x)', '{{fin.debtEquity.8|n2}}', '{{fin.debtEquity.9|n2}}', '{{fin.debtEquity.10|n2}}', '{{fin.debtEquity.11|n2}}'],
      ['Equity ÷ on-book loans (%)', '{{fin.equityToAum.8|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}'],
    ], source: `${SRC.co}. Equity jumped in FY23 (rights issue, ₹1,440 cr) and FY26 (QIP, ₹2,000 cr).` } },
    { pair: [
      { type: 'stacked', title: 'Borrowings grow faster than equity from here', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'n1' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'n1' }], minLabel: 4, source: `${SRC.est} (no new equity assumed)` },
      { type: 'line', title: 'Cash flow is negative by design: loans grow faster than profit', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** a lender\'s operating cash flow is negative whenever its loan book grows, because new loans are an operating outflow. What matters is whether equity keeps up. At Mar-2026 equity was 26% of on-book loans; in our base case (no new equity) it falls to ~{{F.equityToAum.2|pct0}} by FY29E, which still leaves capital adequacy near 19-20% against a 15% minimum. Management\'s stated plan (May-2026) is to stretch capital with co-lending, assignment and Tier 2 debt.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the founder controls 60%; the 2025 QIP brought in foreign and domestic funds',
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutions arrived with the QIP', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter stake: diluted by the QIP, not sold', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 75, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format)',
  blocks: [
    { p: 'Screener\'s NBFC layout, rebuilt into a lender income statement. AUM here is the on-book loan book (the company\'s headline AUM adds co-lent and assigned loans held by banks). Revenue = interest income + fees and other operating income (car-loan commissions gross; the payouts sit in operating expenses); operating expenses include depreciation; provisions = ECL provisions plus write-offs. Lender lines start in FY22, the first year with on-book loans disclosed in our sources.' },
    { statement: { title: 'Lender P&L and balance sheet, FY15–FY29E', rows: [
      { key: 'aum', name: 'On-book loans (year-end)', flag: { type: 'pct', th: 45 }, hl: true },
      { key: 'sales', name: 'Total income' },
      { key: 'interest', name: 'Interest expense' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 45 }, hl: true },
      { key: 'feeIncome', name: 'Fees & other operating income' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'ppop', name: 'Pre-provision operating profit' },
      { key: 'provisions', name: 'Credit cost (ECL + write-offs)', flag: { type: 'pct', th: 50 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth' },
      { key: 'borrowings', name: 'Borrowings' },
      { key: 'nim', name: 'NIM (NII ÷ average on-book loans) %', fmt: 'pct', flag: { type: 'bps', th: 75 } },
      { key: 'creditCost', name: 'Credit cost (÷ average loans) %', fmt: 'pct', flag: { type: 'bps', th: 50 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener NBFC layout)', rows: [
      { key: 'sales', name: 'Total income', yoy: true, flag: { type: 'pct', th: 45 }, hl: true },
      { key: 'interest', name: 'Interest expense' },
      { key: 'expenses', name: 'Opex excl. depreciation + provisions', yoy: true, flag: { type: 'pct', th: 45 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 60 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ] } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'CGCL.research.js')) ? require('./CGCL.research') : null;
  const report = {
    symbol: 'CGCL', listing: 'NSE: CGCL · BSE: 531595', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (NBFCs)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
