// Godfrey Phillips report, part 6: glossary and statement notes (keys = statement row @ year; quarterly keys use model labels).
const X = require('./GODFRYPHLP.ctx');
const { SET_FACTOR } = X;

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Gross sales value (GSV)', 'Sales including all indirect taxes (GST, cess, excise, NCCD): ₹18,379 cr in FY26. Godfrey\'s decks quote it; we do not use it for forecasting'],
      ['Revenue net of excise', 'Revenue from operations less excise duty and NCCD (₹6,391 cr in FY26); Screener\'s "Sales". Since Feb-2026 the new excise sits inside gross revenue, so only the net figure is comparable'],
      ['Excise / NCCD', 'Central taxes per 1,000 sticks, set by length; NCCD = National Calamity Contingent Duty. From 1-Feb-2026 a new specific excise replaced the GST compensation cess'],
      ['GST compensation cess', 'A tax added on top of GST in 2017 to compensate states; abolished for cigarettes on 1-Feb-2026'],
      ['Net realisation per stick', 'Domestic cigarette revenue net of excise ÷ sticks sold: what Godfrey keeps per cigarette before its own costs (₹1.73 in FY26, ~₹1.58 in Q1FY27; GAM estimate)'],
      ['King size / length slabs', 'Cigarettes are taxed by length (up to 65 mm, 65-70, 70-75, longer); king size (~84 mm, e.g. Marlboro) is in the top "other" slab'],
      ['Illicit cigarettes', 'Smuggled or duty-evaded packs sold without Indian tax; ~26% of the market (Tobacco Fact Sheet India 2026)'],
      ['Unmanufactured tobacco (UMT) / leaf', 'Processed tobacco leaf sold to other cigarette makers, mostly abroad; Godfrey\'s main export'],
      ['FCV / non-FCV tobacco', 'Flue-cured Virginia (sold through government auctions) vs other types such as burley, which Godfrey buys from contracted farmers'],
      ['Philip Morris India Trading (PMIT)', 'The company (formerly IPM India Wholesale Trading) that buys the Marlboro Godfrey makes; Godfrey owns 24.8% and books 24.8% of its profit'],
      ['Associate / equity accounting', 'A company in which a group holds 20-50%: its share of profit is added below operating profit, without consolidating revenue'],
      ['Continuing operations', 'The business excluding units being closed; for Godfrey, everything except the 24Seven stores'],
      ['KKMIFS', 'K K Modi Investment & Financial Services, the promoter company that owns 29.85% of Godfrey; Godfrey owns ₹759 cr of its shares'],
      ['COTPA', 'Cigarettes and Other Tobacco Products Act, 2003: bans tobacco advertising and regulates packaging and sales'],
      ['Bonus issue (2:1)', 'Two free shares for each share held (record date 16-Sep-2025); all per-share data in this report are divided by three for earlier periods'],
      ['EBITDA', 'Operating profit before depreciation, interest, tax, other income and the associates\' share'],
      ['Forward P/E', 'Share price ÷ next full fiscal year\'s EPS; Sep-28E EPS = half FY28E + half FY29E'],
      ['Sector factor', `How far the FMCG-set companies' P/E at the 30-Sep-2026 close sits below their five-year medians (${SET_FACTOR}%)`],
      ['Thin-peer-set rule', 'PLAYBOOK §7c: a natural peer set of fewer than three names is not used for the base factor; the FMCG factor for names outside the set applies'],
      ['Post-break window', 'A valuation window that starts when a company\'s earnings or multiple changed regime; here Apr-2024, shown as a sensitivity'],
      ['EV / EBITDA', 'Enterprise value (market value less net cash) ÷ EBITDA'],
      ['DCF / cost of equity', 'Discounted cash flow value; the cost of equity (11.9%) is the return shareholders require'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '−12%: Covid lockdowns cut cigarette sales in Q1FY21.',
  'sales@FY22': '+6%; includes ₹336 cr of 24Seven retail and ₹46 cr of chewing products.',
  'sales@FY23': '+33%: volume +25% and leaf exports +76%; includes ₹415 cr of retail.',
  'pat@FY23': '+58%: the Marlboro associate contributes ₹84 cr for the first time.',
  'sales@FY24': '+13% on Screener, but FY24 excludes retail (restated as discontinued) while FY23 includes it.',
  'otherIncome@FY24': 'Includes ₹161 cr share of associates (Screener files it in other income).',
  'sales@FY25': '+40%: volume +29%, leaf exports +67% to ₹2,010 cr.',
  'pat@FY25': '+21% after an ₹81 cr after-tax loss on closing 24Seven (continuing operations +25%).',
  'ebitdaMargin@FY25': '21.0%: leaf exports (lower margin) rose to 39% of revenue.',
  'sales@FY26': '+14%: volume +20%, leaf exports −4%; excise jumps from February (net figure shown).',
  'ebitdaMargin@FY26': '24.8%, incl. a 31% fourth quarter as the new tax arrived.',
  'pat@FY26': '+42%: associate share ₹283 cr (+35%); no retail loss.',
  'dep@FY26': '₹121 cr vs ₹124 cr: retail assets gone; ₹168 cr of work in progress at Mar-26.',
  'sales@FY27E': 'GAM: volume −4.5%, realisation per stick −2.7%, leaf exports −20%.',
  'ebitdaMargin@FY27E': 'GAM: Q1FY27 15.1%, recovering to ~21% by Q4 as price increases land.',
  'pat@FY27E': 'GAM: −35%; associate share falls to ₹185 cr.',
  'otherIncome@FY27E': 'GAM: treasury ₹162 cr + recurring ₹13 cr + associates ₹185 cr.',
  'sales@FY28E': 'GAM: volume +3%, realisation +7%, leaf +8%.',
  'pat@FY28E': 'GAM: margin back to 22.5%; associate ₹235 cr.',
  'sales@Q4FY26': 'Excise ₹1,698 cr inside gross revenue from February; net revenue +14%.',
  'opm@Q4FY26': '31%: the transition quarter; not explained by the company.',
  'sales@Q1FY27': '−19%: the first full quarter of the new tax; volume −1.9%, leaf exports −42%.',
  'pat@Q1FY27': '−44%: segment result −54%, associate share −56%.',
};

module.exports = { glossary, statementNotes };
