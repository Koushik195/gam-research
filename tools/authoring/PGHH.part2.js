// P&G Hygiene and Health Care report, part 2: what the company does, history and corporate actions (with the financial-year
// change), the industry, and the tailwind test.
const X = require('./PGHH.ctx');
const { C, D, SA, SG, FY26, n0, n1, COMP, Q1, compCagr } = X;
const PR = C.profile, IND = D.industry, CP = D.competition, S26 = SA.find(a => a.fy === 'FY26'), NM = C.fy25NineMonths, J26 = SG.juneYears.at(-1), R26 = C.parent.rows.at(-1);
const rup = s => String(s ?? '').replace(/Rs ?(?=[0-9])/g, '₹');

const business = {
  id: 'business', nav: 'What the company does', kicker: 'The business', title: 'What the company does: Whisper sanitary pads (about two-thirds of sales) and Vicks (one-third)',
  blocks: [
    { p: `Procter & Gamble Hygiene and Health Care (PGHH) is the largest of P&G's listed companies in India. It sells **Whisper** sanitary pads, from the low-priced Choice range through Ultra and Nights to Period Pants; **Vicks**, the cough and cold brand (VapoRub, cough drops, Action 500 tablets, inhaler and a newer cough syrup); and the small **Old Spice** men's range. India is ${n1(FY26.india / FY26.revenue * 100)}% of revenue. The company runs one plant, in Goa, with ${PR.employeesPermanent} permanent employees and ${PR.contractWorkers} contract workers. Much of the rest is made or supplied by P&G group companies: it bought ₹${n0(R26.purchaseGoods)} cr of goods from them in FY26, and one group company makes a large part of the Vicks range.` },
    { pair: [
      { type: 'hbar', title: 'FY26 revenue: hygiene 67.5%, health care 32.5%', unit: '₹ crore, FY26', x: ['Hygiene (mainly Whisper)', 'Vicks ointments and creams', 'Vicks cough drops', 'Tablets'], series: [{ name: 'Revenue', values: [J26.hygiene, J26.ointments, J26.coughDrops, J26.tablets].map(Math.round), fmt: 'num' }], labels: 'all', highlight: 'Hygiene (mainly Whisper)', source: 'AR FY26 note 27.5; brand mapping by GAM' },
      { type: 'column', title: 'Permanent employees: 506 (Jun-22) to 386 (Mar-26)', unit: 'Permanent employees at period end', x: Object.keys(PR.employeesHistory).map(k => k.replace(/(\D+)(\d+)/, '$1-$2')), series: [{ name: 'Employees', values: Object.values(PR.employeesHistory), fmt: 'num' }], labels: 'all', source: 'Annual reports FY2020-21 to FY2025-26 (BRSR and employee notes)' },
    ] },
    { callout: "**So what:** PGHH owns the Indian rights to two leading brands and a very small organisation. The products, technology, sales network, back office and senior managers come from P&G. That is why it earns so much on so little capital, and why outside shareholders depend on decisions taken by the parent." },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: 62 years in India; what matters now is the change of financial year and a busy 2026',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event'], wide: [1], rows: C.history.map(([w, e]) => [w, rup(e)]), source: rup(C.historySrc) } },
    { h: 'The financial-year change, and how this report handles it' },
    { p: `On 23-Jan-2025 the board changed the financial year from July-June to April-March. The switch produced one short year: FY2024-25 ran for nine months, from 1-Jul-2024 to 31-Mar-2025. The company confirms this in its annual report and in its press release of 28-May-2026, which says that "performance versus a 9-month past fiscal will not be comparable". Against those nine months, FY26 revenue would be up 27% and EPS up 35%. Against the same twelve months, revenue was down ${n1(Math.abs(S26.revenueGrowthPct))}% and EPS up ${n1(S26.epsGrowthPct)}%.` },
    { exhibit: { type: 'table', title: 'One change of year, four ways to measure (₹ crore)', head: ['', 'Year to Jun-2024 (reported)', 'Nine months to Mar-2025 (reported FY2024-25)', '12 months to Mar-2025 (comparable FY25)', 'FY26 (reported)'], rows: [
      ['Months', '12 (Jul-23 to Jun-24)', '9 (Jul-24 to Mar-25)', '12 (Apr-24 to Mar-25)', '12 (Apr-25 to Mar-26)'],
      ['Revenue', n0(C.jun24.revenue), n0(NM.revenue), n0(C.fy25.revenue), n0(FY26.revenue)],
      ['Net profit', n0(C.jun24.pat), n0(NM.pat), n0(C.fy25.pat), n0(FY26.pat)],
      ['EPS (₹)', n1(C.jun24.eps), n1(NM.eps), n1(C.fy25.eps), n1(FY26.eps)],
      ['Dividend per share (₹)', '255', '175', 'n.a.', '255'],
    ], source: 'AR FY2023-24, FY2024-25, FY26; June-2024 quarter results. The comparable FY25 = the June-2024 quarter + the audited nine months' } },
    { bullets: [
      '**Model and exhibits:** FY25 is the comparable 12 months (April 2024 to March 2025). The April-June 2024 quarter therefore sits in both the June-2024 year and FY25. Cash flow for FY25 stays the reported nine months, because none was published for April-June 2024 alone.',
      '**History and growth rates:** shown on April-March years rebuilt from quarterly results, so every growth rate compares twelve months with twelve months.',
      '**Valuation history:** each past price is matched to the next full 12-month year investors were looking at on that date. The nine-month EPS of ₹196.11 is never used.',
      '**Dividends** are shown as declared for each reporting period (₹175 belongs to the nine-month year).',
    ] },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'The industry: half of the women who could use pads do not, but more than 50 new brands now compete for those who do',
  blocks: [
    { p: `Public estimates of the market's size differ by more than three times, so we do not use one. This section rests on what management said at the June 2026 analyst call and the September 2026 AGM. **Feminine care** is growing in the mid to high single digits. Only about half of Indian women of menstruating age use a sanitary product, which leaves some ${IND.nonUsersCr} crore non-users. Fewer than half of pad users wear a pad at night, and under 5% of India uses period pants, which cost four to five times a pad. **Cough and cold** is slower, at about 2-3%, and depends on the weather: the 2026 monsoon was poor for it.` },
    { exhibit: { type: 'table', title: 'The competition', head: ['Player', 'Position'], wide: [1], rows: CP.players.map(r => r.map(rup)), source: CP.src } },
    { pair: [
      { type: 'hbar', title: 'PGHH has grown more slowly than its categories', unit: '% a year; midpoint where management gave a range', x: ['Feminine care category', 'Cough and cold category', 'PGHH revenue, FY22 to FY26', 'PGHH revenue, Q1FY27'], series: [{ name: 'Growth', values: [7, 2.5, Math.round(compCagr('revenue', 2022, 2026) * 10) / 10, Q1.revenueYoY], fmt: 'pct' }], labels: 'all', highlight: 'PGHH revenue, Q1FY27', source: 'Analyst call 16-Jun-2026 and AGM 8-Sep-2026 (mid to high single digits, shown at 7%; 2-3%); quarterly results; GAM Research' },
      { type: 'column', title: 'Revenue growth by 12-month year', unit: 'Revenue growth YoY (%), April-March years', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Revenue growth', values: [...[2022, 2023, 2024, 2025, 2026].map(y => Math.round((COMP[y].revenue / COMP[y - 1].revenue - 1) * 1000) / 10), Q1.revenueYoY], fmt: 'pct' }], labels: 'all', highlight: 'Q1FY27', source: 'Quarterly results (12-month years rebuilt by GAM)' },
    ] },
    { p: `Input costs have turned. Pads are mostly plastic film, absorbent polymer and wood pulp. Management said crude oil had moved from $60-65 to $80-90 a barrel and that resin and pulp had followed.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: the category has room to grow; PGHH has not been catching the growth',
  blocks: [
    { verdicts: [
      ['New users of pads', 'Partly', 'About 20 crore women still do not use a sanitary product; category growing mid to high single digits', 'Hygiene revenue was ₹2,919 cr in the June-2024 year and ₹2,897 cr in FY26: flat, while the category grew'],
      ['Trading up to night pads and period pants', 'Yes', '10 crore period pants sold last year, about three times the year before; 1 in 4 period products bought on quick commerce', 'Many makers have entered period pants; better mix has not yet lifted total sales'],
      ['E-commerce and quick commerce', 'Partly', 'Management puts Whisper’s online share in the high 40s, above its overall 44%', 'New brands also start online, where shelf space is free'],
      ['Cough and cold', 'No', 'Category growth of 2-3% (June 2026) and down in recent quarters, though Vicks says it is gaining share', 'Depends on the monsoon and winter'],
      ['Cheaper inputs', 'No', 'Q1FY27 gross margin fell from 63.6% to 57.3%', 'Management calls a price rise "the last thing"'],
    ], head: ['Tailwind', 'Reaches PGHH?', 'Evidence', 'Catch'], title: 'Does each sector tailwind reach PGHH?', source: 'Analyst call 16-Jun-2026; AGM 8-Sep-2026; AR FY26; quarterly results; GAM Research' },
    { callout: `**Verdict:** the category tailwind is real but PGHH is not getting it. Revenue has grown ${n1(compCagr('revenue', 2022, 2026))}% a year since FY22 while management describes feminine care growing at two to four times that rate. Our forecasts need that gap to narrow from FY28E. If it does not, the earnings here are too high.` },
  ],
};

module.exports = { business, history, industry, tailwind };
