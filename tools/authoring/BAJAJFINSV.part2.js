// Bajaj Finserv report, part B-2: the story in charts, what the company owns, history.
const X = require('./BAJAJFINSV.ctx');
const { C, D, n0, n1, price, ps, pBaf, pGen, pLife, pNoa, pDisc, pIns, ltv, all, now, medAll, medPre, medPost, derived, V, SC, qlab, tpAt, X0, ST } = X;
const wf = [pBaf, pGen, pLife, pNoa, pDisc].map(p => Math.round(ps(p.value))); wf.push(wf.reduce((s, v) => s + v, 0));
const SM = D.street.median;

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'waterfall', title: `Our target: the holdings less a ${derived.base}% discount`, unit: '₹ per share (base case)', x: ['Bajaj Finance', 'Bajaj General', 'Bajaj Life', 'Holdco, other', 'Discount', 'Value'], series: [{ name: '₹/share', values: wf }], fmt: 'num', totalFmt: 'num', source: 'GAM Research; Bajaj Finance at the NSE close on 30-Sep-2026, the insurers at the audited Mar-2026 fair value used in our Bajaj Holdings report' },
      { type: 'line', title: `The discount: ${n1(medAll)}% median since 2021, ${n1(now.disc)}% now, the widest`, unit: 'Discount to look-through value (%)', x: all.map(r => qlab(r.d)), series: [{ name: 'Discount', values: all.map(r => Math.round(r.disc * 10) / 10), fmt: 'pct' }], labels: 'last', min: 0, max: 40, lines: [{ v: derived.base, text: `Median ${derived.base}%`, color: '#cf8f1f' }], source: 'NSE closes, annual reports, GAM Research (method in Valuation)' },
    ] },
    { pair: [
      { type: 'column', title: 'Bajaj Finance alone is now worth more than Bajaj Finserv', unit: 'Value of the Bajaj Finance stake less Bajaj Finserv\'s market value (₹ crore)', x: all.slice(-12).map(r => qlab(r.d)), series: [{ name: 'Gap', values: all.slice(-12).map(r => Math.round(r.baf - r.mcap)), fmt: 'num' }], labels: 'none', source: 'NSE closes; GAM Research' },
      { type: 'hbar', title: 'What one share holds (₹)', unit: '₹ per Bajaj Finserv share, 30-Sep-2026', x: ['Bajaj Finance', 'Bajaj General', 'Bajaj Life', 'Holdco and other', 'Share price'], series: [{ name: '₹/share', values: [Math.round(ps(pBaf.value)), Math.round(ps(pGen.value)), Math.round(ps(pLife.value)), Math.round(ps(pNoa.value)), price], fmt: 'num' }], labels: 'all', highlight: 'Share price', source: 'GAM Research' },
    ] },
    { pair: [
      { type: 'hbar', title: 'What decides the rating: the discount', unit: `Value under each discount, ₹; price ₹${n0(price)}`, x: [`${derived.bull}% (bull: 2021-24 median)`, `${derived.base}% (base: median since 2021)`, `${Math.round(medPost)}% (since Sep-2025)`, `${derived.bear}% (bear: today)`], series: [{ name: 'Value', values: [tpAt({ d: derived.bull }), tpAt(), tpAt({ d: medPost }), tpAt({ d: derived.bear })], fmt: 'inr' }], labels: 'all', highlight: `${derived.base}% (base: median since 2021)`, lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research; holdings at base values' },
      { type: 'column', title: 'The insurers: what each valuation says 100% of both is worth', unit: '₹ crore, Bajaj General + Bajaj Life', x: ['Allianz deal (Mar-25)', 'Brokers (median)', 'Audited fair value (Mar-26)'], series: [{ name: '₹ crore', values: [93000, D.street.insurerValues100.general.median + D.street.insurerValues100.life.median, Math.round(X.GEN100 + X.LIFE100)], fmt: 'num' }], labels: 'all', source: 'FY25 annual report (deal); Motilal Oswal, ICICI Direct, Emkay (1-Aug-2026); Bajaj Holdings FY26 annual report (fair value of its 18.10%)' },
    ] },
    { pair: [
      { type: 'column', title: 'Bajaj Finance has been the swing factor', unit: 'Bajaj Finance share price at quarter-end (₹, split-adjusted)', x: all.slice(-12).map(r => qlab(r.d)), series: [{ name: 'Bajaj Finance', values: all.slice(-12).map(r => Math.round(r.d < '2025-06-16' ? r.bf / 10 : r.bf)), fmt: 'num' }], labels: 'none', source: 'NSE closes (÷10 before the Jun-2025 split and bonus)' },
      { type: 'hbar', title: 'Our target against the street', unit: '₹ per share', x: ['GAM bear', 'Share price', 'GAM base', 'GAM bull', 'Emkay (Add)', 'ICICI Direct (Buy)', 'Motilal Oswal (Buy)'], series: [{ name: '₹/share', values: [SC.bear.tp, price, V.tp, SC.bull.tp, 2350, 2360, 2490], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: `GAM Research; broker notes of 1-Aug-2026 (street median ₹${n0(SM)}), all written when the stock was ₹2,029` },
    ] },
  ],
};

const vr = (nm, what, p, how) => [`**${nm}**`, what, n0(p.value), n0(ps(p.value)), `${n1(p.value / ltv * 100)}%`, how];
const business = {
  id: 'business', nav: 'What it owns', kicker: 'The business', title: 'The Bajaj group\'s financial holding company: Bajaj Finance, two insurers and some start-ups',
  blocks: [
    { p: `Bajaj Finserv was created in 2007-08 when the original Bajaj Auto was split into today\'s Bajaj Auto, Bajaj Finserv and Bajaj Holdings & Investment. It has no operations of its own. It owns ${ST.bajajFinance.pct.jun26}% of Bajaj Finance (India\'s largest consumer lender, itself owning 86.7% of Bajaj Housing Finance), 77.33% each of Bajaj General Insurance and Bajaj Life Insurance (formerly Bajaj Allianz; the rest is with Bajaj Holdings and Jamnalal Sons since Allianz left in 2026), and 80-100% of Bajaj Finserv Health, Bajaj Finserv Direct, a mutual-fund company and a new alternatives manager.` },
    { exhibit: { type: 'table', title: `What Bajaj Finserv owns on ${X.ASOF_TXT}`, head: ['Item', 'What it is', 'Value (₹ cr)', '₹ / share', 'Share of total', 'How we value it'], wide: [1, 5], rows: [
      vr('Bajaj Finance', '319.37 crore shares, 51.3%; listed', pBaf, `NSE close ₹${n1(X0.BAJFINANCE)}`), vr('Bajaj General Insurance', '77.33%; unlisted', pGen, 'Audited fair value, Mar-26, less Q1 dividend'), vr('Bajaj Life Insurance', '77.33%; unlisted', pLife, 'Audited fair value, Mar-26'),
      vr('Holding company, other', 'Surplus funds; Health, Direct, AMC, Alternates at cost', pNoa, 'Book, Jun-26, after the FY26 dividend'),
      { hl: true, cells: ['**Look-through value**', 'No holdco debt', `**${n0(ltv)}**`, `**${n0(ps(ltv))}**`, '100%', `Price ₹${n0(price)} is ${n1(now.disc)}% below`] },
    ], source: 'FY26 annual report (note 6; related-party note); Bajaj Holdings FY26 annual report (fair values); Q1FY27 presentation; NSE close on 30-Sep-2026' } },
    { p: `**Bajaj Finance is ${Math.round(pBaf.value / ltv * 100)}% of the value.** Buying Bajaj Finserv is mostly buying Bajaj Finance through a wrapper, with the insurers (${Math.round(pIns.value / ltv * 100)}%) thrown in. The insurers have no market price; their value is an estimate either way.` },
    { p: '**Two holdcos deep.** Bajaj Holdings & Investment owns 38.3% of Bajaj Finserv; Jamnalal Sons, the family\'s main holding company, 8.5%. A Bajaj Holdings shareholder therefore owns Bajaj Finance through two layers of discount.' },
  ],
};

const history = {
  id: 'history', nav: 'History & events', kicker: 'History', title: 'History: a demerger, a split, the Allianz buyout, and a rough 2026 for Bajaj Finance',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Effect'], wide: [1, 2], rows: [
      ['2001', 'Insurance joint ventures with Allianz SE (74:26)', 'Bajaj Allianz General and Bajaj Allianz Life'],
      ['2007-08', 'Original Bajaj Auto demerged into Bajaj Auto, Bajaj Finserv and Bajaj Holdings', 'Bajaj Finserv gets the finance and insurance businesses'],
      ['Sep-2022', 'Bajaj Finserv splits (₹5 to ₹1) and issues 1:1 bonus', '15.9 crore shares became ~159 crore'],
      ['Nov-2023', 'Bajaj Finance raises equity (QIP and preferential warrants to Bajaj Finserv)', 'Stake 52.49% → 51.34%; warrants converted Mar-2025 (51.39%)'],
      ['17-Mar-2025', 'Agreement to buy Allianz\'s 26% of both insurers for ₹24,180 cr', 'With Bajaj Holdings and Jamnalal Sons'],
      ['Jun-2025', 'Bajaj Finance splits (₹2 to ₹1) and issues 4:1 bonus', '31.94 crore shares became 319.37 crore'],
      ['8-Jan / 12-Mar-2026', 'Allianz exit completed; insurers renamed Bajaj General and Bajaj Life', 'Bajaj Finserv 74% → 77.33% of each'],
      ['Q4FY26', 'Stock falls from ₹2,040 to ₹1,632 with Bajaj Finance', 'Discount widens to 27%'],
      ['6-Aug-2026', 'RBI draft: NBFCs to offer only term loans (no revolving credit)', 'Bajaj Finance −6% next day; rule not final by 30-Sep'],
      ['24-Sep-2026', 'Bajaj Finance gives notice of a board meeting to consider raising equity', 'Bajaj Finance −5%; Bajaj Finserv\'s participation unknown'],
    ], source: 'Annual reports FY22-FY26; Q1FY27 presentation; Whalesbook (8-Aug-2026); CNBC-TV18 via TradingView (24-Sep-2026); NSE closes' } },
    { callout: `**Why the history matters for valuation.** Our discount rule takes the median since April 2021. For most of that window Bajaj Finserv traded at 8-27% below its holdings. Since September 2025 the gap has widened to ${n1(now.disc)}%, while Bajaj Finance ran into regulatory and capital questions. We keep the whole window, as the rule says, and show the recent window separately in Valuation.` },
  ],
};
module.exports = { narrative, business, history };
