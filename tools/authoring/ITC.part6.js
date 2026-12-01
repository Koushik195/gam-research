// ITC report, part 6: glossary and statement notes.
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Gross vs net revenue', 'Gross revenue includes excise duty and NCCD collected on cigarettes; net revenue deducts them. GST and (until Jan-2026) compensation cess were never in revenue.'],
      ['Compensation cess', 'A GST-era levy on demerit goods (2017 to 31-Jan-2026) to compensate states for GST revenue losses; on cigarettes 5% plus a specific rate per 1,000 sticks.'],
      ['Specific excise duty', 'A tax per 1,000 sticks by length and filter (₹2,050-8,500 from 1-Feb-2026), independent of price.'],
      ['NCCD', 'National Calamity Contingent Duty: a central duty on tobacco products that continued through GST.'],
      ['Retail sale price (RSP) valuation', 'GST charged on the printed retail price rather than the manufacturer\'s selling price; raises the tax base.'],
      ['Illicit cigarettes', 'Smuggled or duty-evaded cigarettes sold outside the tax net.'],
      ['EBIT per stick', 'Cigarette segment profit divided by the number of sticks sold; ITC aims to restore it to pre-tax-hike levels.'],
      ['KSFT / RSFT / DSFT', 'King-size, regular-size and deluxe-size filter cigarettes (length segments).'],
      ['Segment results / EBIT', 'Profit before interest and tax of each segment, after depreciation, as reported by ITC.'],
      ['SOTP', 'Sum of the parts: each business valued separately, then listed stakes and net cash added.'],
      ['Forward P/E', 'Share price ÷ EPS of the next full fiscal year (actual for past dates, our estimate for recent ones).'],
      ['Trough year', 'A year whose forward EPS is a loss or below half the best of the previous three years; left out of forward-P/E medians.'],
      ['Sector move / factor', 'How far peers\' trailing P/E on 30-Sep-2026 sat below (or above) their five-year medians; applied to the starting multiple.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Listed stake rule', 'A holding in another listed company valued at its 30-Sep-2026 market value less 20%.'],
      ['ICML', 'Integrated consumer goods manufacturing and logistics facility (ITC\'s large food plants).'],
      ['MIP / ADD', 'Minimum import price / anti-dumping duty: trade remedies against cheap imports (here paperboard).'],
      ['DCF / cost of equity', 'Discounted cash flow; the required annual return used to discount future cash (11.3% for ITC).'],
    ], source: 'GAM Research; company and tax definitions' } },
  ],
};

const statementNotes = {
  'sales@FY21': 'Includes hotels (₹664 cr, Covid year).',
  'sales@FY23': '+17%: cigarette recovery and a paper super-cycle (paper EBIT ₹2,294 cr); includes hotels.',
  'sales@FY24': 'Restated without hotels (Screener uses the FY25 comparative); FY23 includes them, so −4% is not like-for-like.',
  'pat@FY25': '₹34,747 cr incl. the ₹14,653 cr after-tax gain on the hotels demerger; ~₹20,094 cr before it.',
  'eps@FY25': '₹27.77 incl. ~₹11.7 of demerger gain; ~₹16.1 before exceptional items.',
  'otherIncome@FY25': 'Includes the demerger gain (Screener books exceptional items here).',
  'sales@FY26': '+4.7% on the P&L basis; ~+8% on sales (₹2,548 cr of excise sits in the Q4 finished-goods stock build).',
  'ebitda@FY26': '₹27,306 cr: cigarette EBIT ₹22,246 cr (+5.5%), FMCG-Others ₹1,812 cr, paper ₹754 cr (−15%).',
  'otherIncome@FY26': '₹2,426 cr other income + ₹377 cr associates (ITC Hotels ₹336 cr) − ₹280 cr exceptional items (labour codes, insurance).',
  'capex@FY26': '₹2,183 cr on Screener (fixed assets purchased); ₹2,752 cr in the segment note.',
  'sales@Q4FY26': 'First two months of the new tax; P&L excise includes ~₹2,500 cr carried in stock, so revenue looks low and the 39% margin high.',
  'sales@Q1FY27': '−11%: cigarette net revenue −22% (consolidated), FMCG +15%, agri −16%, paper +9%.',
  'otherIncome@Q1FY27': 'Includes the ₹406 cr Sproutlife remeasurement gain (exceptional).',
  'pat@Q1FY27': '₹4,394 cr attributable incl. ~₹312 cr after-tax exceptional gain; ~₹4,080 cr before it.',
  'sales@FY27E': 'GAM: cigarettes −13% (volume −6%, realisation −7.6%), FMCG +13%, paper +30% with Century Pulp from August.',
  'ebitda@FY27E': 'Cigarette EBIT ~₹18,200 cr as price increases restore EBIT per stick by Q4.',
  'capex@FY27E': '₹2,800 cr organic + ₹3,498 cr Century Pulp + ~₹150 cr FMCG stake tranches.',
  'pat@FY27E': 'Tax plus minorities at 26% of PBT; no exceptional items.',
  'otherIncome@FY27E': 'Treasury ~₹1,855 cr (after the July dividend and Century Pulp), associates ~₹439 cr, other ~₹140 cr.',
};

module.exports = { glossary, statementNotes };
