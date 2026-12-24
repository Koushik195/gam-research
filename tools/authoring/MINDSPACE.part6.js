// Mindspace REIT part 6: annotated statements, glossary, statement notes.

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY22–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA (ex other income)', hl: true }, { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
      { key: 'dep', name: 'Depreciation' }, { key: 'otherIncome', name: 'Other income' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Profit to unitholders (after minorities)', hl: true, flag: { type: 'pct', th: 40 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'dps', name: 'Distribution per unit, DPU (₹)', fmt: 'n1', hl: true }, { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex (forecasts incl. acquisitions)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'EBITDA' }, { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' }, { key: 'interest', name: 'Finance cost' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Profit to unitholders', hl: true },
    ] } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
    ['REIT', 'Real estate investment trust: a listed trust that owns rent-earning property and must pay out at least 90% of its distributable cash.'],
    ['DPU', 'Distribution per unit: cash paid to unitholders per unit (dividend, interest and repayment of SPV loans).'],
    ['P/DPU, distribution yield', 'Unit price ÷ DPU; its inverse (DPU ÷ price) is the distribution yield. 16x = a 6.25% yield.'],
    ['NOI', 'Net operating income: rent and other property revenue less direct property costs.'],
    ['NDCF', 'Net distributable cash flow: the cash a REIT can distribute after interest, tax and working capital.'],
    ['GAV / NAV', 'Gross asset value of the properties (independent valuer); net asset value = GAV plus other assets less debt and other liabilities.'],
    ['LTV', 'Loan to value: net debt ÷ gross asset value.'],
    ['SPV', 'Special purpose vehicle: the company that owns each property under the trust.'],
    ['GCC', 'Global capability centre: a multinational\'s own technology, research or back-office centre in India.'],
    ['Committed / economic occupancy', 'Committed counts signed leases, including those not yet paying rent; economic counts only space paying rent.'],
    ['WALE', 'Weighted average lease expiry.'],
    ['MTM', 'Mark-to-market: how far market rent is above the rent tenants pay now.'],
    ['Re-leasing spread', 'Rent on a new or renewed lease against the rent on the lease it replaces.'],
    ['msf; psf pm', 'Million square feet; per square foot per month.'],
    ['Sep-28E', 'The twelve months to Sep-2028: ½ FY28E + ½ FY29E.'],
  ], source: 'GAM Research' } }],
};

const statementNotes = {
  'sales@FY23': 'Revenue +30% to ₹2,298 cr; occupancy rose from 84% to 89% (BOB, company data).',
  'pat@FY23': 'Profit to unitholders fell to ₹284 cr: other income was −₹110 cr and finance cost rose 30% (Screener).',
  'sales@FY26': 'Revenue +24% to ₹3,216 cr: occupancy 94%, The Square 110 and, from January 2026, the three sponsor buildings.',
  'eps@FY26': 'Pro forma on 66.20 cr units (30-Jun-2026); reported FY26 EPU was ₹10.05 on weighted-average units.',
  'dps@FY25': 'Includes a one-off tax refund of about ₹0.77 a unit (₹46.6 cr) in Q4FY25.',
  'capex@FY27E': 'Includes the cash paid for Commerzone Pallikaranai and 51% of One Radial (Q1FY27).',
  'sales@Q1FY27': 'Revenue +28% YoY to ₹946 cr: the two Chennai parks for part of the quarter; DPU ₹6.67 (+15%).',
  'interest@Q1FY27': 'Finance cost +26% YoY to ₹256 cr after net debt rose by ₹3,832 cr to pay for the Chennai acquisitions.',
  'ebitdaMargin@FY23': 'Screener-basis margin fell to 67.3% as costs grew faster than revenue; the cause is not explained in the documents we read (we did not read the FY23 annual report).',
  'ebitdaMargin@FY24': 'Margin recovered to 72.0% on Screener figures.',
  'ebitdaMargin@FY26': 'Margin 75.8%: occupancy 94% and in-place rent up from ₹71 to ₹80.4 psf a month (BOB, company data).',
  'pat@FY24': 'Profit to unitholders +85% to ₹525 cr: profit before tax +23% and tax plus minorities fell from 62% to 42% of profit before tax (Screener).',
  'sales@Q3FY26': 'Revenue +25% YoY to ₹814 cr: The Square 110 acquisition and higher occupancy and rent.',
  'sales@Q4FY26': 'Revenue +31% YoY to ₹890 cr: first quarter with the three sponsor buildings bought in January 2026.',
  'pat@Q4FY25':'Profit fell to ₹87 cr; tax was 61% of profit before tax in the quarter (Screener).',
};

module.exports = { statements, glossary, statementNotes };
