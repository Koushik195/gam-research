// Inox Wind report, Part A (continued): balance sheet, ownership charts, annotated statements. Called by INOXWIND.js with its exports.
module.exports = ({ MOD, L5, n0 }) => {
  const A = MOD.annual, F = MOD.forecast.F, ix = l => A.labels.indexOf(l), b = A.labels.length - 1;
  const balance = {
    id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Debt is moderate; the problem is ₹${n0(A.receivables[b])} cr that customers have not paid`,
    blocks: [
      { p: `At Mar-2026 Inox Wind had ₹${n0(A.borrowings[b])} cr of borrowings and leases against ₹${n0(A.cash[b])} cr of cash and bank deposits and ₹${n0(A.investments[b])} cr of investments: net debt of ₹${n0(A.netDebt[b])} cr on Screener's basis. The company's presentations speak of net cash. The capital-management note in its annual report, which also counts supplier bills financed by banks (₹410 cr) and interest-bearing customer advances, shows **net debt of ₹1,886 cr**. The receivables are the larger issue. Customers owed ₹${n0(A.receivables[b])} cr at year end, equal to 97% of a full year's revenue (353 days). Bills more than a year old tripled in FY26, from ₹498 cr to ₹1,536 cr before provisions. The company has set aside ₹679 cr against possible losses (₹403 cr a year earlier). Five customers owe ₹2,715 cr of the total.` },
      { pair: [
        { type: 'column', title: 'Receivables: nearly four times the FY24 level', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L5.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in (balance-sheet schedules)' },
        { type: 'column', title: 'Bills unpaid for over a year tripled in FY26', unit: 'Undisputed trade receivables before provisions (₹ crore)', x: ['Under 6 months', '6-12 months', '1-2 years', '2-3 years', 'Over 3 years'], series: [{ name: 'Mar-2025', values: [1474, 938, 210, 47, 241], fmt: 'num' }, { name: 'Mar-2026', values: [2502, 851, 1004, 106, 426], fmt: 'num' }], labels: 'all', source: 'AR FY26 consolidated note 54 (ageing from due date)' },
      ] },
      { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
        ['Net worth (owners)', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
        ['Borrowings incl. leases', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
        ['Cash, bank and investments', ...L5.map(l => n0(A.cash[ix(l)] + A.investments[ix(l)])), '', ''],
        { hl: true, cells: ['**Net debt**', ...L5.map(l => `**${n0(A.netDebt[ix(l)])}**`), `**${n0(-F.treasury[0])}**`, `**${n0(-F.treasury[1])}**`] },
        ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
        ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
        ['Minorities (inside other liabilities on Screener)', '', '507', '494', '1,004', '1,310', '', ''],
      ], source: 'Screener.in (consolidated); minorities: HDFC Securities (Mar-23), AR FY25 (Mar-24), AR FY26 (Mar-25 restated, Mar-26); GAM estimates for Mar-27E and Mar-28E' } },
      { callout: `**How our model treats working capital.** It ties up about 85 paise for each extra rupee of revenue (FY26's ratio on Screener's layout). Without minorities in the calculation, the true FY26 figure was about 115%; JM Financial, on its own definition, puts net working capital at 415 days. So our forecast already assumes the cash cycle improves. Even then growth absorbs ₹${n0(F.owcChange[0])} cr in FY27E and ₹${n0(F.owcChange[1])} cr in FY28E.` },
    ],
  };
  const ownershipBase = {
    id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Jain family holds 44%; small shareholders more than quadrupled in two years',
    blocks: [
      { pair: [
        { type: 'line', title: 'Promoters down to 44%, foreign funds up to 15%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
        { type: 'column', title: 'Shareholders: 1.2 lakh to 5.2 lakh since Mar-2024', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
      ] },
    ],
  };
  const statements = {
    id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
    blocks: [
      { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
        { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 60 }, hl: true },
        { key: 'ebitda', name: 'EBITDA', hl: true },
        { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 2500 } },
        { key: 'dep', name: 'Depreciation' },
        { key: 'otherIncome', name: 'Other income (incl. exceptional items in history)' },
        { key: 'pbt', name: 'Profit before tax' },
        { key: 'pat', name: 'Net profit to owners (after minorities)', hl: true },
        { key: 'eps', name: 'EPS (₹; FY26 on 172.82 cr shares)', fmt: 'n2' },
        { key: 'cfo', name: 'Cash from operations' },
        { key: 'capex', name: 'Capex' },
      ] } },
      { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
        { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 60 }, hl: true },
        { key: 'ebitda', name: 'EBITDA' },
        { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
        { key: 'otherIncome', name: 'Other income' },
        { key: 'dep', name: 'Depreciation' },
        { key: 'pat', name: 'Net profit to owners', hl: true },
      ] } },
    ],
  };
  return { balance, ownershipBase, statements };
};
