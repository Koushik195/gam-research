// P&G Hygiene and Health Care report, part 6: glossary and statement notes (keys = statement row @ period; annual periods are
// the engine's labels: Jun15..Jun24 = years to June, FY25 = comparable 12 months to Mar-2025, FY26; quarterly keys Q#FY##).
const X = require('./PGHH.ctx');
const { SET_FACTOR, C, n0 } = X;
const NM = C.fy25NineMonths;

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Financial year (FY)', 'From FY26, the 12 months April to March. The company used July-June years until June 2024; "year to Jun-2024" means July 2023 to June 2024'],
      ['FY2024-25 (nine months)', 'The company’s transition year: 1-Jul-2024 to 31-Mar-2025'],
      ['FY25 (comparable)', 'In this report, the 12 months April 2024 to March 2025, the sum of four reported quarters, so that it can be compared with FY26'],
      ['Hygiene / health care', 'The two product lines: mainly Whisper sanitary pads / Vicks cough and cold products. The company reports them as one segment and gives their sales once a year'],
      ['Value share', 'A brand’s part of all rupees spent in its category, here as measured by Nielsen'],
      ['Advertising and promotion', 'Advertising plus trade incentives, shown as one line in the quarterly results'],
      ['Gross margin', 'Revenue less the cost of materials and bought-in goods, as a share of revenue'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax and other income'],
      ['Royalty', 'Fee paid to P&G for brands and technology'],
      ['Toll and contract manufacturing', 'Toll: the brand owner supplies materials and pays a processing fee. Contract: the maker buys the materials and sells the finished product'],
      ['GDOPL', 'Gillette Diversified Operations Private Limited, the P&G group company that makes Vicks products for PGHH'],
      ['Related-party transaction', 'A deal with a company in the same group'],
      ['Contingent liability (disputed claim)', 'A possible cost, such as a disputed tax demand, shown in the notes but not booked'],
      ['Advance pricing agreement', 'A deal with the tax authority on how prices between group companies in different countries are taxed'],
      ['Special dividend', 'A one-time dividend on top of the regular one (₹25 of the ₹255 for FY26)'],
      ['Promoter', 'The controlling shareholder: P&G, 70.64%'],
      ['Forward P/E', 'Share price ÷ EPS of the next full 12-month year. Sep-28E EPS = half FY28E + half FY29E, the one-year-forward EPS a year from now'],
      ['De-rating', 'A fall in the multiple of earnings that investors pay'],
      ['Sector factor', `How far ten other FMCG companies' P/E at the 30-Sep-2026 close sits below their five-year medians (${SET_FACTOR}%)`],
      ['EV/EBITDA', 'Enterprise value (market value less net cash) ÷ EBITDA'],
      ['DCF / cost of equity', 'Value of future cash flows today; the cost of equity (11.3%) is the yearly return used to discount them'],
      ['ROE', 'Return on equity: profit ÷ shareholders’ funds'],
    ], source: 'GAM Research' } },
  ],
};

const NR = 'not researched for this initiation';
const statementNotes = {
  'ebitdaMargin@Jun16': `26.7% against 21.2% (Screener, years to June); ${NR}.`, 'pat@Jun16': `+22% (Screener); ${NR}.`,
  'otherIncome@Jun17': '₹67 cr (Screener); the year of a ₹389 dividend.', 'ebitdaMargin@Jun18': `25.3% (Screener); ${NR}.`,
  'otherIncome@Jun18': '₹18 cr against ₹67 cr: cash had been paid out in the June-2017 year.', 'pat@Jun18': 'EPS ₹115.4 against ₹133.3.',
  'sales@Jun19': '+20% (year to June 2019).', 'ebitdaMargin@Jun19': `21.0% against 25.3% (Screener); ${NR}.`, 'otherIncome@Jun19': '₹45 cr as cash rebuilt.',
  'sales@Jun21': '+19%: hygiene +17%, health care +24%.', 'pat@Jun21': '+50%: EBITDA margin 24.8%.', 'ebitdaMargin@Jun21': '24.8% against 20.2%.',
  'ebitdaMargin@Jun22': '21.3% against 24.8%: input-cost inflation.', 'pat@Jun22': '−12% on higher input costs.',
  'pat@Jun23': '+18%.', 'otherIncome@Jun23': '₹40 cr: more cash and higher deposit rates.',
  'sales@FY25': `Comparable 12 months April 2024 to March 2025 (sum of four quarters): ₹4,306 cr, +4.4% on the same 12 months a year earlier. The +2% shown is against the year to June 2024, which shares one quarter with it. The company's own FY2024-25 was nine months: ₹${n0(NM.revenue)} cr.`,
  'pat@FY25': `₹718 cr over the comparable 12 months (EPS ₹221.08), −3.7% on the same 12 months a year earlier; the reported nine-month figure was ₹${n0(NM.pat)} cr (EPS ₹${NM.eps}).`,
  'dep@FY25': '₹45 cr over the 12 months.', 'dep@FY26': '₹37 cr: older plant fully written off and some assets sold.',
  'cfo@FY25': `Nine months only (July 2024 to March 2025), as reported: ₹${n0(NM.cfo)} cr. No cash-flow statement exists for April-June 2024 alone.`,
  'capex@FY25': 'Nine months only (July 2024 to March 2025), as reported.',
  'ebitdaMargin@FY26': '27.3%: advertising and promotion down to 12.2% of revenue from 14.1%; gross margin 63.5%.',
  'pat@FY26': '+19% on the comparable FY25 (company: +19%); DPS ₹255 including a ₹25 special.',
  'ebitdaMargin@FY27E': 'Down 2.8 points: resin and pulp costs and more brand spending; Q1FY27 was 19.1%.', 'pat@FY27E': 'We forecast a fall of about 9%.',
  'sales@Q1FY25': '+9%.', 'pat@Q1FY25': '₹81 cr after a ₹13 cr asset write-down and high advertising (16.5% of revenue).', 'sales@Q3FY25': '+10%: the strongest quarter of the last two years.',
  'pat@Q1FY26': 'More than doubled: advertising and promotion was only 7.3% of revenue, against 16.5%.',
  'pat@Q3FY26': '+12%: EBITDA margin 31.8%.', 'sales@Q4FY26': '−5.1%.', 'sales@Q1FY27': '−4.9% on a year-ago quarter that grew 0.6%.',
  'pat@Q1FY27': '−34%: gross margin 57.3% against 63.6%; advertising and promotion +21%.',
};

module.exports = { glossary, statementNotes };
