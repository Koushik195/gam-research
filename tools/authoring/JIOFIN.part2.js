// Jio Financial Services report, part B-2: the story in charts, what the company owns, history.
const X = require('./JIOFIN.ctx');
const { C, D, n0, n1, price, ps, pRil, pBook, pPrem, ltv, all, now, medAll, medPre, medPost, derived, V, SC, qlab, tpAt, X0, RN } = X;
const wf = [pRil, pBook, pPrem].map(p => Math.round(ps(p.value))); wf.push(wf.reduce((s, v) => s + v, 0));
const JC = C.jioCredit, OB = C.otherBusinesses, SA = X.SA;

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'waterfall', title: `Our target: RIL shares plus the rest of the book, plus a ${derived.base}% premium`, unit: '₹ per share (base case)', x: ['RIL shares', 'Rest of the book', 'Premium', 'Value (before rounding to ₹5)'], series: [{ name: '₹/share', values: wf }], fmt: 'num', totalFmt: 'num', source: 'GAM Research; RIL at the NSE close on 30-Sep-2026, the rest at book rolled forward' },
      { type: 'line', title: `The premium to look-through value: ${n1(medAll)}% median, ${n1(now.prem)}% now`, unit: 'Premium of market value to look-through value (%)', x: all.map(r => qlab(r.d)), series: [{ name: 'Premium', values: all.map(r => Math.round(r.prem * 10) / 10), fmt: 'pct' }], labels: 'last', min: 0, max: 70, lines: [{ v: derived.base, text: `Median ${derived.base}%`, color: '#cf8f1f' }], source: 'Screener.in prices, annual reports, GAM Research (method in Valuation)' },
    ] },
    { pair: [
      { type: 'column', title: 'The share price has fallen from ₹354 to ₹217 since March 2024', unit: 'JFS share price at quarter-end (₹)', x: all.map(r => qlab(r.d)), series: [{ name: 'JFS', values: all.map(r => Math.round(r.px)), fmt: 'num' }], labels: 'ends', source: 'Screener.in weekly closes; NSE close for 30-Sep-2026' },
      { type: 'column', title: 'Look-through value per share moved less, and mostly with RIL', unit: 'Look-through value per JFS share (₹)', x: all.map(r => qlab(r.d)), series: [{ name: 'Look-through', values: all.map(r => Math.round(r.ltvps)), fmt: 'num' }], labels: 'ends', source: 'GAM Research' },
    ] },
    { pair: [
      { type: 'column', title: `Jio Credit\'s loan book: ₹${n0(JC.aum.Q1FY26)} cr to ₹${n0(JC.aum.Q1FY27)} cr in a year`, unit: 'Gross AUM (₹ crore)', x: ['Jun-25', 'Mar-26', 'Jun-26'], series: [{ name: 'AUM', values: [JC.aum.Q1FY26, JC.aum.Q4FY26, JC.aum.Q1FY27], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation' },
      { type: 'column', title: 'Jio Credit\'s profit more than doubled, from a small base', unit: 'Jio Credit profit after tax (₹ crore)', x: ['Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'PAT', values: [JC.q1fy26.pat, JC.q4fy26.pat, JC.q1fy27.pat], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation' },
    ] },
    { pair: [
      { type: 'hbar', title: 'What decides the rating: the premium', unit: `Value under each premium, ₹; price ₹${n1(price)}`, x: [`${derived.bull}% (bull: 2024 median)`, `${derived.base}% (base: median since Mar-2024)`, `${Math.round(medPost)}% (since Mar-2025)`, `${derived.bear}% (bear: today)`, '0% (look-through value)'], series: [{ name: 'Value', values: [tpAt({ p: derived.bull }), tpAt(), tpAt({ p: medPost }), tpAt({ p: derived.bear }), tpAt({ p: 0 })], fmt: 'inr' }], labels: 'all', highlight: `${derived.base}% (base: median since Mar-2024)`, lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research; RIL at the 30-Sep-2026 close' },
      { type: 'hbar', title: 'Our target against the street', unit: '₹ per share', x: ['GAM bear', 'GAM base', 'GAM bull', 'Share price', 'Deven Choksey', 'Geojit', 'Motilal Oswal'], series: [{ name: '₹/share', values: [SC.bear.tp, V.tp, SC.bull.tp, price, 263, 273, 315], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: 'GAM Research; broker notes of 2-Jul and 17-Jul-2026 (street median ₹273)' },
    ] },
  ],
};

const vr = (nm, what, v, how) => [`**${nm}**`, what, n0(v), n1(ps(v)), `${n1(v / ltv * 100)}%`, how];
const business = {
  id: 'business', nav: 'What it owns', kicker: 'The business', title: 'A core investment company holding RIL shares, a fast-growing lender and a set of young financial businesses',
  blocks: [
    { p: `Jio Financial Services (JFS) is Reliance Industries\' financial-services arm, demerged and listed in August 2023. It is registered with RBI as a **core investment company**: it holds shares in its own group\'s financial businesses and does not lend to the public itself. It owns 100% of Jio Credit (a lending NBFC), Jio Payments Bank, Jio Payment Solutions (a payment aggregator), Jio Insurance Broking, Jio Finance Platform (the JioFinance app) and Jio Leasing; 50% of joint ventures with BlackRock (mutual funds, wealth, broking) and Allianz (reinsurance, general insurance); and, through RIIHL and RSHL, **${n0(RN * 1e7)} RIL shares (6.10% of RIL)**.` },
    { exhibit: { type: 'table', title: `What JFS owns on ${X.ASOF_TXT}`, head: ['Item', 'What it is', 'Value (₹ cr)', '₹ / share', 'Share of total', 'How we value it'], wide: [1, 5], rows: [
      vr('Reliance Industries', '82.56 crore shares via RIIHL (48.19 cr) and RSHL (34.38 cr)', pRil.value, `NSE close ₹${n0(X0.RELIANCE)}`),
      vr('Rest of the book', 'Jio Credit (₹7,163 cr equity, Mar-26), payments, broking, app, JVs, treasury and the warrant money received', pBook.value, 'Book, rolled forward to 30-Sep-2026'),
      { hl: true, cells: ['**Look-through value**', 'JFS itself has no debt', `**${n0(ltv)}**`, `**${n1(ps(ltv))}**`, '100%', `Price ₹${n1(price)} is ${n1(now.prem)}% above`] },
    ], source: 'RIL shareholding pattern (30-Jun-2026); FY26 annual report; Q1FY27 call; GAM Research' } },
    { exhibit: { type: 'table', title: 'The operating businesses in Q1FY27', head: ['Business', 'Owned', 'Scale (Q1FY27)', 'Stage'], wide: [2], rows: [
      ['Jio Credit (NBFC)', '100% (BofA to take up to 49.9%)', `AUM ₹${n0(JC.aum.Q1FY27)} cr; PAT ₹${JC.q1fy27.pat} cr; capital adequacy ${JC.car}%`, 'Scaling'],
      ['Jio Payments Bank', '100%', `${OB.paymentsBank.casa} mn accounts; deposits ₹${OB.paymentsBank.deposits} cr; ${n0(OB.paymentsBank.bc)} business correspondents`, 'Operational turnaround (company)'],
      ['Jio Payment Solutions', '100%', `Payments processed ₹${n0(OB.paymentSolutions.tpvQ1)} cr; net fees ₹${OB.paymentSolutions.netFeeQ1} cr`, 'Operational turnaround (company)'],
      ['Jio BlackRock AMC', '50%', `AUM ₹${n0(OB.amc.aumQ1)} cr (mostly liquid and debt funds)`, 'Incubation'],
      ['Jio Insurance Broking', '100%', `Premium facilitated ₹${OB.insuranceBroking.premiumQ1} cr; fees ₹${OB.insuranceBroking.feeQ1} cr`, 'Scaling'],
      ['Allianz Jio Reinsurance', '50%', `Premium written ₹${OB.reinsurance.gwpQ1} cr in its first full quarter`, 'Incubation'],
      ['Jio BlackRock wealth and broking; Jio Allianz General', '50%', 'Broking beta due in Q2FY27; general insurance awaiting approval', 'Incubation'],
    ], source: 'Q1FY27 presentation and call' } },
    { p: `**RIL shares are ${Math.round(pRil.value / ltv * 100)}% of the value.** Buying JFS today is mostly buying RIL through a wrapper, plus a start-up financial group with ₹${n0(pBook.value)} cr of capital. The operating businesses are growing fast but are small: Jio Credit, the largest, earned ₹${JC.fy26Pat.toFixed(0)} cr in FY26.` },
  ],
};

const history = {
  id: 'history', nav: 'History & events', kicker: 'History', title: 'History: a demerger, a listing premium that faded, promoter warrants and a Bank of America partner',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Effect'], wide: [1, 2], rows: [
      ['1-Jul-2023', 'RIL\'s financial-services undertaking demerged into Reliance Strategic Investments, renamed JFS; one JFS share for each RIL share', '635.33 crore shares; RIL stake, cash and investments transferred'],
      ['21-Aug-2023', 'Listed on NSE and BSE', 'Traded at 1.6-1.9x next-year book through 2024'],
      ['FY25', 'JFS becomes an RBI-registered core investment company; BlackRock ventures widened to wealth management and broking; JioFinance app built out', 'Costs start to rise'],
      ['Oct-2024', 'RIL 1:1 bonus', 'JFS group\'s RIL holding doubles to 82.56 crore shares, no change in value'],
      ['FY25', 'RIL falls 14%; Jio Credit starts to borrow', 'Book −₹15,651 cr (comprehensive loss); premium falls to 17% by Mar-2025'],
      ['Jun-Jul 2025', 'Payments bank becomes 100% owned; Jio BlackRock\'s first fund offer closes 2-Jul-2025', 'Fees start to grow'],
      ['3-Sep-2025', '₹15,825 cr of warrants to the promoter group at ₹316.50', '₹3,956 cr received'],
      ['Mar-2026', 'Allianz Jio Reinsurance starts writing business', 'Share of JVs turns to a loss'],
      ['30-Apr-2026', 'Petroleum Trust dissolved; RSHL a 100% subsidiary', 'RSHL\'s RIL dividend now revenue (₹509 cr with RIIHL\'s in Q1FY27)'],
      ['Q1FY27', 'Second warrant tranche ₹5,934 cr; 25 crore shares issued', 'Shares 660.33 crore; promoters 49.1%'],
      ['12-Aug-2026', 'Bank of America agrees to invest up to ₹18,268 cr for up to 49.9% of Jio Credit', 'Subject to RBI and CCI approval at 30-Sep-2026'],
    ], source: 'FY24-FY26 annual reports; quarterly presentations and calls; RIL shareholding patterns; Business Today (12-Aug-2026)' } },
    { callout: `**Why the history matters for valuation.** Our rule takes the median premium since the window opened in March 2024. The four quarter-ends of 2024 (premium ${n1(medPre)}% median) were the listing euphoria; since March 2025 the median is ${n1(medPost)}%. We keep all 11 points, as the rule says, and show both windows in Valuation.` },
  ],
};
module.exports = { narrative, business, history };
