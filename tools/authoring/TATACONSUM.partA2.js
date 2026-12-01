// Tata Consumer report, Part A2: capital allocation, balance sheet, ownership base, annotated statements, and the writer.
const fs = require('fs');
const path = require('path');
const { financials, margins, RD, C, n } = require('./TATACONSUM');
const TR = C.treasury, F6 = C.fy26;
const NCS = [['Mar-22', 2600 + 797 - 1412], ['Mar-23', 2797 + 1433 - 1600], ['Mar-24', 2454 + 871 - 3477], ['Mar-25', 2818 + 969 - 2393], ['Mar-26', 3420 + 1443 - 2820]]; // Screener cash + investments - borrowings (incl. leases)

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: ~₹5,800 cr spent on two acquisitions in 2024, funded by a ₹3,000 cr rights issue and cash; dividends ~65% of profit; capex modest',
  blocks: [
    { p: `Tata Consumer does not need much capital to run: cash capex was ₹335 cr in FY24, ₹460 cr in FY25 and ₹449 cr in FY26 (2-3% of revenue) against operating cash flow of ₹1,937 cr, ₹2,057 cr and ₹2,422 cr. The big decisions were acquisitions. In Jan-2024 the board approved buying Capital Foods (Ching's Secret, Smith & Jones; 75% bought on 1-Feb-2024 for ₹3,881 cr, the remaining 25% to be bought within three years) and Organic India (99.99% bought from Fabindia on 16-Apr-2024 for ₹1,952 cr). They were bridge-financed (borrowings ₹3,477 cr at Mar-24, incl. leases) and then refinanced by a rights issue of 3.66 cr shares at ₹818 (1 for 26; record date 27-Jul-2024), which raised ₹2,996 cr. Earlier, Tata Coffee's minorities were bought out through a share-for-share scheme (2.38 cr new TCPL shares, Jan-2024). Dividends have been ~63-65% of EPS: ₹7.75 (FY24), ₹8.25 (FY25), ₹10 (FY26, paid after the 10-Jun-2026 AGM).` },
    { pair: [
      { type: 'column', title: 'Dividend per share: ₹4.05 (FY21) to ₹10 (FY26)', unit: '₹ per share, by year earned', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Dividend', values: [4.05, 6.05, 8.45, 7.75, 8.25, 10], fmt: 'n1' }], labels: 'all', source: 'Q4FY26 deck slide 22; AR FY26 note 14' },
      { type: 'column', title: 'Operating cash flow vs capex', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRCco() },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Three years'], rows: [
      ['Cash from operations', '{{A.cfo.9|num}}', '{{A.cfo.10|num}}', '{{A.cfo.11|num}}', n(1937 + 2057 + 2422)],
      ['Purchase of fixed assets', '(335)', '(460)', '(449)', '(1,244)'],
      ['Acquisition of companies (Capital Foods, Organic India)', '(3,859)', '(1,809)', '–', '(5,668)'],
      ['Investment in Tata Starbucks and group companies', '(25)', '(125)', '–', '(150)'],
      ['Rights issue (net of expenses)', '–', '2,981', '–', '2,981'],
      ['Dividends paid', '(809)', '(741)', '(820)', '(2,370)'],
      { hl: true, cells: ['**Net cash, company definition (before leases)**', '–', `**${n(TR.mar25.netCashCompany)}**`, `**${n(TR.mar26.netCashCompany)}**`, 'Cash, deposits, liquid funds, ICDs less borrowings'] },
    ], source: 'Screener.in cash-flow schedules; AR FY26 notes 13-16; Q4FY26 deck (net cash ₹2,978 cr)' } },
    { callout: `**The capital question.** The Capital Foods and Organic India deals cost ~₹7,200 cr for 100% of both (₹3,881 cr paid for 75% of Capital Foods, ₹${n(TR.mar26.purchaseCommitment)} cr booked for the last 25%, ₹1,952 cr for Organic India) for businesses that together sell ~₹1,300 cr a year: ~5.5x sales. They grow 25-40% and carry ~48% gross margins, but they earn far less than their cost of capital today (Capital Foods' own profit was ₹104 cr in FY26 on a ₹3,881 cr price for 75%). Management now leans on organic growth and says it will pay 65% of profit as dividends; we assume no new acquisitions, capex of ₹650-750 cr a year and net cash rising to ~₹{{F.treasury.2|num}} cr by FY29E (company basis less leases, before the ₹${n(TR.mar26.purchaseCommitment)} cr Capital Foods commitment).` },
  ],
};
function SRCco() { return 'Tata Consumer annual reports; Screener.in (consolidated)'; }

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n(TR.mar26.netCashCompany)} cr of net cash, but 55% of assets are goodwill and brands; suppliers fund the inventory`,
  blocks: [
    { p: `At Mar-26 Tata Consumer held ₹${n(TR.mar26.grossTreasury)} cr of cash, deposits, liquid funds and inter-corporate deposits against ₹${n(TR.mar26.borrowings)} cr of borrowings, ₹${n(TR.mar26.cashPool)} cr of which is a cash-pooling overdraft in the international business that is matched by current-account balances. Net cash was ₹${n(TR.mar26.netCashCompany)} cr (company basis) or ₹${n(TR.mar26.netCashAfterLeases)} cr after ₹${n(TR.mar26.leases)} cr of lease liabilities. Two debt-like items sit outside borrowings: the commitment to buy the last 25% of Capital Foods (₹${n(TR.mar26.purchaseCommitment)} cr, non-current) and contingent consideration of ₹${n(TR.mar26.contingentConsideration)} cr. The asset side is dominated by ₹${n(C.intangibles.goodwillMar26)} cr of goodwill and ₹${n(C.intangibles.otherIntangiblesMar26)} cr of brands and other intangibles from past acquisitions (Tetley, Eight O'Clock Coffee), the 2020 Tata Chemicals consumer merger and the 2024 deals; by business, goodwill is ₹6,631 cr in India, ₹2,185 cr in the UK and Europe, ₹2,098 cr in the US and ₹771 cr in Canada. Together they are 55% of total assets. That is why return on equity is only ~7% even in a good year. Working capital is lean: trade payables (₹3,875 cr) are larger than receivables (₹1,148 cr) and roughly equal to inventory (₹3,527 cr); the company reports 21 days of operating working capital and −2 days in India.` },
    { pair: [
      { type: 'column', title: 'Net cash: ₹2,630 cr (Mar-23), net debt after the 2024 deals, ₹2,043 cr again by Mar-26', unit: '₹ crore; Screener basis (cash + investments − borrowings incl. leases; includes strategic stakes, excludes ICDs)', x: NCS.map(x => x[0]), series: [{ name: 'Net cash', values: NCS.map(x => x[1]), fmt: 'num' }], labels: 'all', source: 'Screener.in balance sheets' },
      { type: 'line', title: 'Working capital: inventory ~4 months, funded by suppliers', unit: 'Days (Screener)', x: 'A.labels', from: 'FY17', series: [{ name: 'Inventory days', ref: 'A.inventoryDays', fmt: 'num' }, { name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }, { name: 'Payable days', ref: 'A.payableDays', fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { callout: `**Modelling note.** Screener's "other liabilities" carry ₹4,609 cr that is not working capital (minorities ₹1,401 cr, net deferred tax ₹2,025 cr on acquired brands, the Capital Foods commitment, contingent consideration, tax balances). We take it out of working capital (TATACONSUM.patch.js), so the model's working capital is 5.2% of sales, close to the company's 21 days, rather than −13.6%; net cash is the company figure less leases (₹${n(TR.mar26.netCashAfterLeases)} cr). The ₹1,391 cr of debt-like acquisition liabilities (~₹14 a share) are a memo in the DCF.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Tata group 33.8%, Indian institutions 25.0% and rising, foreign funds 20.1% and falling',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds selling, Indian institutions buying', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Tata group: 33.8%, diluted by the Jan-2024 Tata Coffee share issue', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 25, max: 40, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated accounts. FY20 onward include the consumer-products business of Tata Chemicals (merged Feb-2020); Capital Foods from 1-Feb-2024; Organic India from 16-Apr-2024. Screener\'s "other income" line includes exceptional items. Net profit is attributable to Tata Consumer\'s shareholders and after the share of Tata Starbucks and associates (TATACONSUM.patch.js). Forecast years (FY27-29E) are GAM estimates.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation & amortisation', flag: { type: 'pct', th: 40 } },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items, Screener)', flag: { type: 'pct', th: 60 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (attributable)', hl: true, flag: { type: 'pct', th: 20 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 8 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 20 } },
    ] } },
  ],
};

function write() {
  const B = fs.existsSync(path.join(__dirname, 'TATACONSUM.research.js')) ? require('./TATACONSUM.research') : null;
  const p = { financials, margins, capital, balance, ownershipBase, statements };
  const report = {
    symbol: 'TATACONSUM', listing: 'NSE: TATACONSUM · BSE: 500800', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(p) : Object.values(p),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
module.exports = { capital, balance, ownershipBase, statements, write };
