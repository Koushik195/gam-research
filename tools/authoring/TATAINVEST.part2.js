// Tata Investment report, part B-2: the story in charts, what the company owns, history.
const X = require('./TATAINVEST.ctx');
const { C, n0, n1, price, ps, pTitan, pTrent, pTcpl, pTcap, pOthT, pNonT, pRest, pDisc, ltv, tataListed, all, now, medAll, medPre, medPost, derived, V, SC, qlab, tpAt, CL, amcExtra } = X;
const wf = [pTitan, pTrent, pTcpl, pTcap, pOthT, pNonT, pRest, pDisc].map(p => Math.round(ps(p.value))); wf.push(wf.reduce((s, v) => s + v, 0));
const L12 = all.slice(-12);

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'waterfall', title: `Our target: the holdings less a ${derived.base}% discount`, unit: '₹ per share (base case)', x: ['Titan', 'Trent', 'Tata Consumer', 'Tata Capital', 'Other Tata', 'Non-Tata listed', 'Unlisted, net', 'Discount', 'Value'], series: [{ name: '₹/share', values: wf }], fmt: 'num', totalFmt: 'num', source: 'GAM Research; listed shares (Mar-2026 counts) at NSE closes on 30-Sep-2026; the rest from 30-Jun-2026 total equity' },
      { type: 'line', title: `The discount: ${n1(medAll)}% median since 2021, ${n1(now.disc)}% now`, unit: 'Discount to look-through value (%)', x: all.map(r => qlab(r.d)), series: [{ name: 'Discount', values: all.map(r => Math.round(r.disc * 10) / 10), fmt: 'pct' }], labels: 'last', min: -50, max: 70, lines: [{ v: derived.base, text: `Median ${derived.base}%`, color: '#cf8f1f' }], source: 'NSE closes, company total equity, GAM Research (method in Valuation). Negative = premium' },
    ] },
    { pair: [
      { type: 'column', title: 'The price caught up with the portfolio in 2023-24 and has stayed there', unit: 'Share price at quarter-end (₹, per Re1 share)', x: all.map(r => qlab(r.d)), series: [{ name: 'Price', values: all.map(r => Math.round(r.px)), fmt: 'num' }], labels: 'none', source: 'NSE closes; before the Oct-2025 split divided by 10' },
      { type: 'column', title: 'Look-through value per share rose less', unit: 'Look-through value per share at quarter-end (₹)', x: all.map(r => qlab(r.d)), series: [{ name: 'Look-through', values: all.map(r => Math.round(r.ltv / X.H.shares)), fmt: 'num' }], labels: 'none', source: 'GAM Research' },
    ] },
    { pair: [
      { type: 'hbar', title: 'What decides the rating: which history you believe', unit: `Value under each discount, ₹; price ₹${n0(price)}`, x: [`${derived.bear}% (bear: 2021-23 median)`, `${derived.base}% (base: median since 2021)`, `${derived.bull}% (today)`, `${n1(medPost)}% (since Mar-2024)`], series: [{ name: 'Value', values: [tpAt({ d: derived.bear }), tpAt(), tpAt({ d: now.disc }), tpAt({ d: medPost })], fmt: 'inr' }], labels: 'all', highlight: `${derived.base}% (base: median since 2021)`, lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research; holdings at base values' },
      { type: 'stacked', title: 'What one share holds (₹)', unit: '₹ per share, 30-Sep-2026', x: ['Holdings', 'Price'], series: [{ name: 'Listed Tata companies', values: [Math.round(ps(tataListed)), 0], fmt: 'num' }, { name: 'Other listed', values: [Math.round(ps(pNonT.value)), 0], fmt: 'num' }, { name: 'Unlisted and other, net', values: [Math.round(ps(pRest.value)), 0], fmt: 'num' }, { name: 'Share price', values: [0, price], fmt: 'num', color: '#b4232a' }], labels: 'none', source: 'GAM Research' },
    ] },
    { pair: [
      { type: 'column', title: 'Its five biggest holdings, 30-Sep-2026', unit: '₹ crore at the NSE close', x: ['Titan', 'Tata Consumer', 'Trent', 'Tata Capital', 'Indian Hotels'], series: [{ name: 'Value', values: [pTitan.value, pTcpl.value, pTrent.value, pTcap.value, X.HD.find(h => h.sym === 'INDHOTEL').shares * CL.INDHOTEL / 1e7].map(Math.round), fmt: 'num' }], labels: 'all', source: 'FY26 annual report (note 7.5.1) share counts; NSE closes' },
      { type: 'hbar', title: 'Our target against the price', unit: '₹ per share', x: ['GAM bear', 'GAM base', 'GAM bull', 'Share price', 'Look-through value'], series: [{ name: '₹/share', values: [SC.bear.tp, V.tp, SC.bull.tp, price, Math.round(ps(ltv))], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: 'GAM Research. No broker publishes a target' },
    ] },
  ],
};

const vr = (nm, what, p, how) => [`**${nm}**`, what, n0(p.value), n0(ps(p.value)), `${n1(p.value / ltv * 100)}%`, how];
const business = {
  id: 'business', nav: 'What it owns', kicker: 'The business', title: 'A 1937 investment company: a basket of Tata blue chips, some non-Tata shares, and a small unlisted tail',
  blocks: [
    { p: `Tata Investment Corporation was set up by Tata Sons in 1937 and is an RBI-registered investment company. It has no operations: 22 employees manage a portfolio of ${C.profile.investees} companies (${C.profile.quoted} listed, ${C.profile.unquoted} unlisted). Tata Sons owns 68.51% and other Tata companies 4.87% more. It also owns 32.09% of Tata Asset Management and 50% of Tata Trustee Company (associates), and a 100% investment subsidiary, Simto. The company says its Tata holdings "are generally held for a longer term and may be considered as strategic".` },
    { exhibit: { type: 'table', title: `What Tata Investment owns on ${X.ASOF_TXT}`, head: ['Item', 'What it is', 'Value (₹ cr)', '₹ / share', 'Share of total', 'How we value it'], wide: [1, 5], rows: [
      vr('Titan', '1.79 crore shares', pTitan, `NSE close ₹${n0(CL.TITAN)}`), vr('Trent', '1.52 crore shares', pTrent, `NSE close ₹${n1(CL.TRENT)}`), vr('Tata Consumer Products', '4.60 crore shares', pTcpl, `NSE close ₹${n1(CL.TATACONSUM)}`), vr('Tata Capital', '8.29 crore shares; listed Oct-2025', pTcap, `NSE close ₹${n1(CL.TATACAP)}`),
      vr('Other listed Tata companies', 'Voltas, IHCL, Tata Chemicals, Tata Steel, Tata Motors, Tata Elxsi, Tata Power, TCS', pOthT, 'NSE closes'), vr('Other listed shares', '61 non-Tata companies', pNonT, 'NSE closes (₹34 cr at Mar-26 value)'),
      vr('Unlisted, funds, bonds, associates, net', 'NSE, Tata Autocomp, Tata Sons, funds, deposits, Tata AMC at equity value, less tax and payables', pRest, '30-Jun-2026 total equity, rolled'),
      { hl: true, cells: ['**Look-through value**', 'No debt; before tax on a sale', `**${n0(ltv)}**`, `**${n0(ps(ltv))}**`, '100%', `Price ₹${n1(price)} is ${n1(now.disc)}% below`] },
    ], source: 'FY26 annual report (notes 7.5, 7.5.1); Q1FY27 results; NSE closes on 30-Sep-2026; GAM Research' } },
    { p: `**Listed Tata companies are ${Math.round(tataListed / ltv * 100)}% of the value; Titan alone is ${Math.round(pTitan.value / ltv * 100)}%.** Buying Tata Investment is buying a Tata-heavy basket, weighted to the consumer names (Titan, Tata Consumer, Trent, Indian Hotels, Voltas). The non-Tata book (${Math.round(pNonT.value / ltv * 100)}%) is spread across 61 large companies, the biggest being HDFC Bank, Larsen & Toubro and Sun Pharma.` },
    { p: `**Cross-holdings.** Tata Power, Tata Chemicals, Tata Steel, Tata Consumer and Trent each own a little of Tata Investment (3.25% together), while Tata Investment owns shares in all five. Tata Sons, its parent, is also one of its unlisted holdings: 326 shares carried at ₹${n1(C.unquotedMar26.tataSons.fv)} cr. We count the full share count and do not adjust for the circularity, as is usual.` },
  ],
};

const history = {
  id: 'history', nav: 'History & events', kicker: 'History', title: 'History: a quiet compounder until Tata Sons\' listing deadline turned it into a trading stock',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Effect'], wide: [1, 2], rows: [
      ['1937', 'Set up by Tata Sons as The Investment Corporation of India', 'Long-term portfolio of Tata and other shares'],
      ['FY2019', 'Ind AS: listed shares carried at market; ₹450 cr buyback', 'Book value now tracks the portfolio; 5.06 crore shares (₹10)'],
      ['30-Sep-2022', 'RBI classifies Tata Sons as an upper-layer NBFC, which must list within three years', 'Stock +72% in the quarter; discount 64% to 46%'],
      ['2023 to Mar-2024', 'Market treats it as a way to own a piece of a future Tata Sons listing', 'Price ₹174 (Mar-23) to ₹624 (Mar-24, per Re1 share); discount 58% to 4%'],
      ['Mar-2024', 'Tata Sons applies to surrender its core-investment-company registration', 'Would remove the listing obligation if accepted'],
      ['30-Sep-2025', 'Listing deadline passes; application still pending', 'Price ₹1,033 at the quarter-end, a 47% premium; record high ₹1,184 on 3-Oct-2025'],
      ['Oct-2025', '1:10 share split; Tata Capital lists', 'Tata Capital moves to quoted holdings'],
      ['Jan-Mar 2026', 'Tata stocks and the market fall', 'Total equity ₹32,623 cr to ₹28,834 cr; price ₹698 to ₹541'],
      ['12-Sep-2026', 'RBI rejects Tata Sons\' surrender application (PTI)', 'Tata Sons remains an upper-layer NBFC'],
      ['17-Sep-2026', 'Tata Sons board approves a plan to list (Business Today)', `Price ₹${n1(price)} on 30-Sep-2026, ${n1(now.disc)}% below look-through value`],
    ], source: 'Annual reports FY19-FY26; NSE closes; company total equity; Outlook Business / PTI (12-Sep-2026); Business Today (11-Sep-2026, 18-Sep-2026)' } },
    { callout: '**Why the history matters for valuation.** Our discount rule takes the median since April 2021. That window holds two regimes: a 46-67% discount before the Tata Sons listing story, and near zero (or a premium) since March 2024. The median sits between them. We keep every quarter, as the rule says, and show the windows before and after separately in Valuation.' },
  ],
};
module.exports = { narrative, business, history };
