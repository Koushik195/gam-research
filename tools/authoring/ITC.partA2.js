// ITC report, Part A (2): balance sheet, ownership base, annotated statements.
const fs = require('fs');
const path = require('path');
const SCR = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'ITC', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: '₹41,137 cr of cash and investments, of which ~₹30,700 cr is an interest-earning treasury; the rest is ITC Hotels, EIH and other stakes',
  blocks: [
    { p: 'At Mar-2026 ITC\'s consolidated balance sheet held **₹41,137 cr of cash and investments** on Screener\'s definition: ₹3,009 cr of cash and bank balances, ₹20,751 cr of current investments (mutual funds, bonds, certificates of deposit) and ₹17,378 cr of long-term investments. Not all of that is treasury. ₹5,288 cr is associates carried at equity (ITC Hotels ₹4,645 cr for its 39.85% stake), and ₹2,790 cr is quoted equity held at fair value (EIH 10.09 cr shares ₹2,759 cr; HLV ₹31 cr). Borrowings were ₹2,399 cr: a ₹2,100 cr working-capital demand loan taken in Q4FY26, a ₹60 cr term loan and ₹213 cr of leases. **Net interest-earning treasury was therefore ~₹30,700 cr (~₹24 a share)**. In the SOTP we value ITC Hotels, EIH and HLV at the 30-Sep-2026 market price less 20% and take them out of net cash so they are not counted twice. Inventory rose ₹2,985 cr to ₹18,623 cr in FY26: leaf tobacco is held for 18-24 months, and finished cigarettes now carry the much larger excise duty.' },
    { pair: [
      { type: 'column', title: 'Cash and investments ~₹38,000-41,000 cr for three years', unit: 'Cash, bank and investments on Screener (₹ crore; incl. strategic stakes)', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'all', source: 'Screener.in; AR FY26' },
      { type: 'line', title: 'Inventory days jumped to 209 in FY26 (excise in stock)', unit: 'Days (consolidated, Screener)', x: RL, series: [{ name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Receivable days', values: SCR.rows['Debtor Days'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash, bank and investments (Screener)', '{{A.cashAndInvestments.10|num}}', '{{A.cashAndInvestments.11|num}}'],
      ['of which associates at equity (ITC Hotels ₹4,263 cr / ₹4,645 cr)', '4,712', '5,288'],
      ['of which quoted equity at fair value (EIH, HLV)', '3,629', '2,790'],
      { hl: true, cells: ['**Net interest-earning treasury (approx.)**', '**~30,300**', '**~30,700**'] },
      ['Inventories', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
    ], source: 'Screener.in; AR FY26 consolidated balance sheet, notes 4 and 16; GAM Research' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'No promoter: BAT ~23%, Indian institutions ~49% and rising, foreign funds falling',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign holders (incl. BAT) down from 43% to 34%; Indian institutions up to 49%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs (incl. BAT)', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in (to Jun-2026)' },
      { type: 'column', title: 'Retail shareholders up to 41.5 lakh as the price fell', unit: 'Number of shareholders (lakh)', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num', scale: 1e-5 }], labels: 'ends', source: 'Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E (consolidated; FY23 and earlier include hotels; FY24 restated without)', rows: [
      { key: 'sales', name: 'Revenue (net of excise)', flag: { type: 'pct', th: 10 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 250 } }, { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'otherIncome', name: 'Other income (actuals incl. associates and exceptional items)' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (attributable)', hl: true, flag: { type: 'pct', th: 20 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n2' }, { key: 'dps', name: 'DPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex (FY27E incl. acquisitions)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated)', rows: [
      { key: 'sales', name: 'Revenue (net of excise)', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income (incl. associates and exceptional items)' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit (attributable)', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
