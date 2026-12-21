// Authoring source for the Power Finance Corporation initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js) on the STANDALONE basis (PFC.patch.js). Part A (this file): chapters built
// on reported financials. Part B (PFC.research.js + part2-6, shared PFC.ctx.js / ctx2 / mult) adds the research
// chapters and the sum of the parts, which PFC.sotp.js carries into the engine before the report is written.
// Usage: node src/model.js PFC && node tools/authoring/PFC.js && node src/model.js PFC
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'PFC', 'research');
const SRC = { co: 'PFC annual reports FY23-FY26, Q1FY27 presentation, Screener.in (standalone), GAM Research', est: 'Company, Screener.in (standalone); GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit doubled in four years; FY26 was the peak of the write-back cycle',
  blocks: [
    { p: 'Standalone profit went from ₹10,022 cr in FY22 to ₹20,051 cr in FY26 (19% a year) while the loan book grew from ₹3.73 to ₹5.80 lakh cr (12% a year). Three things did it: the loan book grew as states borrowed for their utilities and the Late Payment Surcharge Rules (2022) cleared ₹1.4 lakh cr of overdue power bills; legacy private power loans were resolved, so provisions turned into write-backs (net releases in FY23, FY24 and FY26); and REC\'s dividends to PFC doubled (₹1,347 cr in FY22, ₹2,717 cr in FY26). ROE rose from 17.9% to 20.7%. But FY26 included ~₹1,800 cr of write-backs (~₹1,460 cr after tax) that will not repeat, and growth slowed to 6.8%.' },
    { pair: [
      { type: 'column', title: 'Net profit: ₹10,022 cr to ₹20,051 cr in four years, then a dip', unit: 'Standalone net profit (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE peaked at 20.7%; we expect ~16% without write-backs', unit: 'Return on average equity (%), standalone', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 10, max: 22, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Net interest income: flat in FY27E as yields fall', unit: 'Net interest income (₹ crore), standalone', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'column', title: 'Provisions: four years of write-backs or near zero', unit: 'Impairment on loans (₹ crore; negative = net release)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Provisions', ref: 'fin.provisions', fmt: 'num' }], labels: 'all', source: 'Annual reports (impairment on financial instruments); GAM estimates' },
    ] },
    { callout: '**Our view:** PFC is a low-cost machine (operating costs, including FX hedging costs, are ~0.3% of loans), so profit is driven by three numbers: the spread, loan growth and credit cost. All three were at their best in FY26. We forecast EPS of ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}} for FY27-29E ({{F.epsGrowth.0|chg}}, {{F.epsGrowth.1|chg}}, {{F.epsGrowth.2|chg}}) and ROE of {{F.roe.0|pct}} → {{F.roe.2|pct}}: still high for a quasi-sovereign lender, but lower than FY26.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹6.2 lakh crore balance sheet: 94% loans, funded ~5:1 by debt',
  blocks: [
    { p: 'At Mar-2026 PFC (standalone) had ₹6,18,515 cr of assets: ₹5,80,115 cr of gross loans (₹10,399 cr of ECL provisions against them), ₹20,718 cr of investments (REC at its 2019 cost of ₹14,500 cr, PFC Infra Finance IFSC ₹500 cr, and ~₹5,700 cr of listed power-sector stakes such as NHPC, Coal India, Suzlon and PTC at fair value) and derivative assets from its currency hedges. It was funded by ₹1,02,532 cr of equity, ₹4,97,778 cr of borrowings (incl. accrued interest) and ₹18,204 cr of other liabilities. Borrowings were 4.9x equity, the lowest in a decade.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, standalone)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Gross loans (AUM)', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Total assets', '{{A.totalAssets.7|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}'],
      ['Borrowings ÷ equity (x)', '{{fin.debtEquity.7|n2}}', '{{fin.debtEquity.9|n2}}', '{{fin.debtEquity.10|n2}}', '{{fin.debtEquity.11|n2}}'],
      ['Loans ÷ equity (x)', '{{fin.leverage.7|n2}}', '{{fin.leverage.9|n2}}', '{{fin.leverage.10|n2}}', '{{fin.leverage.11|n2}}'],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Equity grows faster than debt: leverage keeps falling', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 12, source: SRC.est },
      { type: 'line', title: 'Cash from operations swings with loan growth', unit: 'Cash from operations (₹ crore), standalone', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (standalone)' },
    ] },
    { callout: '**Read this right:** a lender\'s operating cash flow is negative when its book grows (new loans are an operating outflow). What matters is equity. PFC retains ~70% of profit, so equity grows ~12% a year against loan growth of 6-8% in our forecast: borrowings ÷ equity falls from {{fin.debtEquity.11|n2}}x (FY26) to {{fin.debtEquity.14|n2}}x (FY29E). That is spare capital (CRAR 23.4% vs 15% required), which the merger with REC would absorb.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Government holds 56%; foreign funds have been buying',
  blocks: [
    { pair: [
      { type: 'column', title: 'Government stake: 55.99%, unchanged; no OFS', unit: 'Promoter (President of India) holding (%)', x: 'SH.periods', series: [{ name: 'Government of India', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'all', min: 40, max: 60, lines: [{ v: 51, text: 'Government-company floor: 51%', color: '#b4232a' }], source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Foreign funds up from 17% to 21%; domestic funds down', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public (retail and others)', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format, standalone)',
  blocks: [
    { p: 'Screener\'s NBFC layout rebuilt into a lender income statement on the standalone basis. Total income = interest income + fees and other operating income; the latter is mostly dividends from REC (₹2,717 cr in FY26), PFC Consulting and listed stakes, plus fees and commission. Operating expenses include depreciation, CSR and the net FX translation loss (₹1,588 cr in FY26), because Screener places that loss in Expenses. Provisions = impairment on financial instruments (negative = write-back). Ratios are on the gross loan book. All per-share data on 330.01 cr shares (after the Sep-2024 1:4 bonus).' },
    { statement: { title: 'Lender P&L and balance sheet, FY22–FY29E (standalone)', rows: [
      { key: 'aum', name: 'Gross loans (year-end)', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'sales', name: 'Total income' },
      { key: 'interest', name: 'Interest expense' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'feeIncome', name: 'Fees & other operating income (incl. REC dividend)' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation, CSR, FX loss)' },
      { key: 'ppop', name: 'Pre-provision operating profit' },
      { key: 'provisions', name: 'Impairment (negative = write-back)', inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth' },
      { key: 'borrowings', name: 'Borrowings' },
      { key: 'nim', name: 'NIM (NII ÷ average loans) %', fmt: 'pct', flag: { type: 'bps', th: 30 } },
      { key: 'creditCost', name: 'Credit cost (impairment ÷ average loans) %', fmt: 'n2', flag: { type: 'bps', th: 30 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 200 } },
    ], source: 'Company (loans, fees, impairment), Screener.in (standalone), GAM Research estimates FY27-29E' } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener NBFC layout, standalone)', rows: [
      { key: 'sales', name: 'Total income', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'interest', name: 'Interest expense' },
      { key: 'expenses', name: 'Opex excl. depreciation + impairment + FX', yoy: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ], source: 'Screener.in (standalone), company results' } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./PFC.sotp').syncSotp();
  const B = require('./PFC.research');
  const report = {
    symbol: 'PFC', listing: 'NSE: PFC · BSE: 532810', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Financials (Government financiers)',
    cover: B.cover, sections: B.sections({ financials, balance, ownershipBase, statements }), statementNotes: B.statementNotes,
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
