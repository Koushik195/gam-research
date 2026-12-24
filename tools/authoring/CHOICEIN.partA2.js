// Choice International report, Part A (2): balance sheet (loan books, client balances, borrowings), ownership base, statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'A ₹3,566 cr balance sheet on ₹1,672 cr of equity: two loan books, client balances and ₹908 cr of borrowings',
  blocks: [
    { p: 'Choice\'s consolidated balance sheet (Mar-2026) has three kinds of assets. **Loans** of ₹1,323 cr: the NBFC\'s MSME, micro-LAP and solar loans and working-capital loans, plus the broking arm\'s **margin trading funding (MTF)** of ₹292 cr, secured on clients\' shares. **Cash and bank balances** of ₹519 cr, of which ₹325 cr are bank balances other than cash (fixed deposits, much of them margin placed with exchanges and clients\' funds; the split between clients\' and own money is not disclosed in the pages we read). **Receivables** of ₹437 cr, mostly from government clients of the advisory arm and from clearing. They are funded by **equity** of ₹1,672 cr (plus ₹152 cr of minority interest) and **borrowings** of ₹908 cr (term loans, working-capital loans and NCDs).' },
    { exhibit: { type: 'table', title: 'Consolidated balance sheet, summary (₹ crore)', head: ['', 'Mar-2025', 'Mar-2026'], rows: [
      ['Loans (NBFC loans, MTF, other)', '943', '1,323'],
      ['of which margin trading funding', '213', '292'],
      ['Cash and bank balances', '491', '519'],
      ['Trade receivables', '275', '437'],
      ['Investments (incl. securities held for trade)', '78', '202'],
      ['Fixed assets incl. intangibles and CWIP', '265', '403'],
      ['Other assets', '567', '682'],
      { hl: true, cells: ['**Total assets**', '**2,619**', '**3,566**'] },
      ['Borrowings', '679', '908'],
      ['Other liabilities (incl. payables to clients)', '834', '834'],
      ['Minority interest', '78', '152'],
      { hl: true, cells: ['**Net worth (owners)**', '**1,028**', '**1,672**'] },
    ], source: 'AR FY26 consolidated balance sheet and notes 9, 18 (Rs lakh converted); Screener.in groupings. Rows may not add exactly because of groupings' } },
    { pair: [
      { type: 'column', title: 'Borrowings: four times FY23 by FY26', unit: 'Borrowings at 31 March (₹ crore)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Borrowings', values: [219, 206, 455, 679, 908], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Receivables grew faster than revenue', unit: 'Trade receivables at 31 March (₹ crore)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Receivables', values: [82, 116, 187, 275, 437], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { callout: '**What the model does not see.** (1) When NH\'s ₹900 cr arrives, the broking subsidiary\'s equity rises and Choice records the excess over book in equity; our engine has no minority line, so book value per share is understated by roughly ₹17 a share (our estimate: ~61% of the enlarged broking book, ₹574 cr + ₹900 cr, less 90% of the old ₹574 cr, is ~₹383 cr) and the cash is assumed to go straight into MTF loans. (2) The engine holds working capital at a fixed share of revenue, so the loan books and receivables grow with revenue and consume cash: that is why the DCF is very low (valuation chapter). (3) We do not deduct clients\' money from treasury because the split is not disclosed; treasury is already net debt.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Promoters 53.7% (Jun-2026); a well-known investor ~7%; mutual funds almost absent',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoter share down from 58%, public up', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in (to Jun-2026)' },
      { type: 'column', title: 'Shareholders: from ~2,000 to ~25,000 in five years', unit: 'Number of shareholders (period end)', x: ['Mar-21', 'Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Shareholders', values: [1925, 3560, 5101, 18513, 21984, 26091, 25427], fmt: 'num' }], labels: 'all', source: 'BSE shareholding pattern via Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E (consolidated; net profit = profit to Choice\'s owners)', rows: [
      { key: 'sales', name: 'Revenue from operations', flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'EBITDA (incl. interest earned on the loan books)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' }, { key: 'pbt', name: 'Profit before tax (after finance cost)' },
      { key: 'pat', name: 'Net profit to owners (after tax and minorities)', hl: true }, { key: 'eps', name: 'EPS (₹, 30-Sep-2026 share basis)', fmt: 'n2' },
      { key: 'netWorth', name: 'Net worth (owners)' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated, Screener basis)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit to owners', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
