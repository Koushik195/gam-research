// IREDA report, Part A2: annotated financials (lender format), from the model's fin series and Screener quarters.
const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format)',
  blocks: [
    { p: 'Screener\'s NBFC layout rebuilt into a lender income statement. Total income = interest income + fees and other income (fees and commission, fair-value gains on derivatives, other operating income and other income such as interest on tax refunds). Operating expenses include depreciation, CSR and foreign-exchange translation losses; impairment on loans is shown separately. Loans outstanding are gross (before provisions). FY22-FY23 are standalone (IREDA had no subsidiary until May-2024); FY24 onward consolidated. Years before FY22 are shown for profit, book and funding cost only: the loan book and the income split were not in the documents we hold.' },
    { statement: { title: 'Lender P&L and balance sheet, FY15–FY29E', rows: [
      { key: 'aum', name: 'Loans outstanding (year-end)', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'sales', name: 'Total income' },
      { key: 'interest', name: 'Interest expense' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'feeIncome', name: 'Fees & other income' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation, CSR, FX loss)' },
      { key: 'ppop', name: 'Pre-provision operating profit' },
      { key: 'provisions', name: 'Impairment on loans', flag: { type: 'pct', th: 100 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹, Screener basis: year-end shares)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth', flag: { type: 'pct', th: 30 } },
      { key: 'borrowings', name: 'Borrowings' },
      { key: 'nim', name: 'NIM (NII ÷ average loans) %', fmt: 'pct', flag: { type: 'bps', th: 40 } },
      { key: 'creditCost', name: 'Credit cost (impairment ÷ average loans) %', fmt: 'n2', flag: { type: 'bps', th: 40 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
    ], source: 'Company (loans, fees, impairment: AR FY26 five-year summary), Screener.in (consolidated; standalone FY15-FY23), GAM Research estimates FY27-29E' } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener NBFC layout)', rows: [
      { key: 'sales', name: 'Total income', yoy: true, flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'interest', name: 'Interest expense' },
      { key: 'expenses', name: 'Opex excl. depreciation + impairment', yoy: true, flag: { type: 'pct', th: 100 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ], source: 'Screener.in (standalone to Dec-2023, consolidated from Mar-2024), company results' } },
  ],
};

module.exports = { statements };
