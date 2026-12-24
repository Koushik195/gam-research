// Jio Financial Services report, part B-3: the "industry" (holdcos and Indian financial services), tailwind test, the RIL
// stake, Jio Credit, and the other businesses.
const X = require('./JIOFIN.ctx');
const { C, D, n0, n1, price, sh, ps, pRil, pBook, ltv, tpAt, now, derived, X0, RN, chg, up, BD, jclBook, jclUplift, dilGain } = X;
const JC = C.jioCredit, OB = C.otherBusinesses, MO = D.street.brokers[0];
const per10 = RN * X0.RELIANCE * 0.1 * (1 + derived.base / 100) / sh;

const industry = {
  id: 'industry', nav: 'Holdco or financial company?', kicker: 'Industry', title: 'Holding company or financial company? The market has priced JFS as both',
  blocks: [
    { p: 'Indian holding companies usually trade **below** the value of what they own: minority holders cannot reach the shares inside, dividends are only partly passed on, and there is tax if the shares are ever sold. Our library\'s holdcos trade 10-85% below look-through value (Tata Investment about 10%, Bajaj Holdings about 50%, JSW Holdings about 68%, Bombay Burmah about 85% at 30-Sep-2026).' },
    { p: `JFS has traded **above** its look-through value at every quarter-end since listing, by ${n1(X.wkMin)}% to ${n1(X.wkMax)}% on weekly prices. The market treats it as a young financial company with Reliance\'s distribution (Jio\'s mobile customers, Reliance Retail\'s stores and merchants) and global partners (BlackRock, Allianz, now Bank of America), not as a box of RIL shares. Indian lending, payments, asset management and insurance are all growing and under-penetrated; that is the option investors pay for.` },
    { callout: `**What this means here:** the premium has fallen from about ${derived.bull}% in 2024 to ${n1(now.prem)}% now, while the operating businesses grew fast. The market has grown more sceptical about how soon the option pays, not less interested in the businesses. Whether the premium recovers is the main question for the stock.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do India\'s financial-services tailwinds reach JFS\'s shareholders? Slowly, and through a small part of the value',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Channel', 'Does it reach JFS?', 'Evidence'], wide: [2], rows: [
      ['RIL\'s share price', '**Yes, fully**', `A 10% move in RIL moves our target by about ₹${n1(per10)} a share`],
      ['Credit growth (home loans, loans against property, corporate and SME)', 'Yes, through Jio Credit', `AUM ×2.6 in a year to ₹${n0(JC.aum.Q1FY27)} cr; but Jio Credit\'s equity is ₹${n0(jclBook)} cr of a ₹${n0(ltv)} cr look-through value`],
      ['Digital payments', 'Partly', `Payment solutions processed ₹${n0(OB.paymentSolutions.tpvQ1)} cr in Q1FY27 at about 12 basis points of net margin`],
      ['Mutual-fund and insurance growth', 'Only as an option today', 'JVs at 50%; AMC AUM mostly liquid funds; insurance JVs just starting'],
      ['Interest rates', 'Both ways', 'Lower rates cut Jio Credit\'s funding cost (7.07%) but also treasury income'],
    ], source: 'Q1FY27 presentation; GAM Research' } },
    { callout: '**Verdict:** the sector tailwinds are real and Jio Credit is catching them. But on our numbers the businesses outside the RIL stake are only about a quarter of the value, and their profits are a few hundred crore a year. The tailwind reaches the shareholder mostly through the premium the market is willing to pay.' },
  ],
};

const ril = {
  id: 'ril', nav: 'The RIL stake', kicker: 'Holding 1', title: `The RIL stake: ${Math.round(pRil.value / ltv * 100)}% of the value, and we rate RIL a HOLD`,
  blocks: [
    { p: `JFS\'s subsidiary RIIHL owns 48.19 crore RIL shares and RSHL owns 34.38 crore: 82.56 crore together, 6.10% of RIL, worth ₹${n0(pRil.value)} cr at the 30-Sep-2026 close of ₹${n0(X0.RELIANCE)}, or ₹${n1(ps(pRil.value))} for each JFS share. The shares came with the 2023 demerger (they were RIL\'s own shares held through these companies). They pay RIL\'s dividend (₹${n0(C.q1fy27.dividend)} cr received in Q1FY27, including other dividends) and are marked to market in book value. We published RIL as a HOLD with a ₹1,200 target, almost exactly the 30-Sep-2026 price.` },
    { exhibit: { type: 'table', title: `JFS value at different RIL prices (premium ${derived.base}%)`, head: ['RIL price (₹)', 'RIL stake (₹ cr)', 'JFS value (₹)', 'vs price'], rows: [0.8, 0.9, 1, 1200 / X0.RELIANCE, 1.1, 1.2].map(f => { const r = X0.RELIANCE * f, v = tpAt({ ril: r }); return [n0(r) + (f === 1 ? ' (30-Sep close)' : Math.abs(r - 1200) < 1 ? ' (our RIL target)' : ''), n0(RN * r), n0(v), chg(up(v))]; }), source: 'GAM Research; rest of the book at base' } },
    { callout: `**Motilal Oswal values the stake at its own RIL target less a 10% holding discount** (₹1,260 bn, about ₹197 of its ₹315 target). We use the market price, as our holdco rule does, and apply one premium or discount to the whole of JFS from its own history.` },
  ],
};

const lending = {
  id: 'jiocredit', nav: 'Jio Credit', kicker: 'Holding 2', title: `Jio Credit: a ₹${n0(JC.aum.Q1FY27)} cr loan book growing 2.6x a year, now with Bank of America as a partner`,
  blocks: [
    { pair: [
      { type: 'column', title: 'Borrowings grew with the book', unit: '₹ crore', x: ['Jun-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Borrowings', values: [JC.borrowings.Q1FY26, JC.borrowings.Q4FY26, JC.borrowings.Q1FY27], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation. Debt to equity 1.7x → 3.0x → 3.9x' },
      { type: 'column', title: 'Net interest income ×2.2 in a year', unit: 'Net interest income (₹ crore)', x: ['Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'NII', values: [JC.q1fy26.nii, JC.q4fy26.nii, JC.q1fy27.nii], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation' },
    ] },
    { p: `Jio Credit lends against homes and property (${JC.mixQ1FY27.mortgages}% of AUM), to corporates and SMEs (${JC.mixQ1FY27.corporateSme}%) and against securities (${JC.mixQ1FY27.las}%). It disbursed ₹${n0(JC.disbQ1FY27)} cr in Q1FY27, all organic. Cost of funds is ${JC.cof}%, which the company calls among the lowest in the industry; JFS\'s capital and the Reliance name stand behind it. Q1FY27 profit was ₹${JC.q1fy27.pat} cr on equity of roughly ₹7,000-7,500 cr: an annualised return on equity of about 5%. Motilal Oswal expects 10.4% by FY28E. Credit costs are low so far, but **the book is young and has not been through a cycle**.` },
    { p: `**The Bank of America deal (12-Aug-2026).** NB Holdings, a Bank of America subsidiary, will subscribe for 26.5% of Jio Credit for ₹${n0(BD.first.amount)} cr and for warrants taking it to up to ${BD.maxStake}% for ₹${n0(BD.warrants.amount)} cr more (₹${n0(BD.total)} cr in all), subject to RBI and CCI approval. On our arithmetic the price is about ₹${n0(BD.pricePerShare)} a share, which values Jio Credit at about ₹${n0(BD.preMoney)} cr before the new money: **${n1(BD.preMoney / jclBook)}x its March 2026 book** (Motilal Oswal uses 2.5x FY28E book).` },
    { exhibit: { type: 'table', title: 'What the Bank of America price does to our numbers', head: ['View', 'Value / share (₹)', 'Note'], wide: [2], rows: [
      ['Jio Credit at book (our base, inside the 40% premium)', n0(tpAt()), 'The history behind the premium is measured on book'],
      ['Deal completed: new equity at 2.6x book', n0(tpAt({ x: dilGain })), `JFS\'s share of Jio Credit\'s book rises by about ₹${n0(dilGain)} cr; not in the base because approvals were pending on 30-Sep-2026`],
      ['Everything at market or deal price, no premium', n1(X.marks), `Jio Credit at ₹${n0(BD.preMoney)} cr (+₹${n0(jclUplift)} cr); RIL at market; the rest at book`],
    ], source: 'Business Today and Inc42 (12-Aug-2026); FY26 annual report; GAM Research' } },
  ],
};

const others = {
  id: 'others', nav: 'Payments, AMC and insurance', kicker: 'Holding 3', title: 'Payments, asset management and insurance: real traction, little profit yet',
  blocks: [
    { exhibit: { type: 'table', title: 'The other businesses, and how Motilal Oswal values them (Mar-28E)', head: ['Business', 'Q1FY27', 'MOSL method', 'MOSL value (₹ bn)'], wide: [1], rows: [
      ['Jio Payment Solutions', `₹${n0(OB.paymentSolutions.tpvQ1)} cr processed; gross fees ₹${OB.paymentSolutions.grossFeeQ1} cr`, '5x FY28E sales', '48'],
      ['Jio Payments Bank', `Deposits ₹${OB.paymentsBank.deposits} cr; total income ₹${OB.paymentsBank.totalIncomeQ1} cr`, '1.8x FY28E book', '9'],
      ['Jio Insurance Broking', `Premium ₹${OB.insuranceBroking.premiumQ1} cr; fees ₹${OB.insuranceBroking.feeQ1} cr`, '25x FY28E EPS', '49'],
      ['Jio BlackRock AMC (50%)', `AUM ₹${n0(OB.amc.aumQ1)} cr`, '8% of FY28E AUM', '24'],
      ['Wealth, broking, insurance JVs, app', 'Starting up', 'Not valued', '—'],
    ], source: 'Q1FY27 presentation; Motilal Oswal (17-Jul-2026)' } },
    { p: 'The company says the payments bank and payment solutions achieved an "operational turnaround" in Q1FY27 (positive at the unit-economics level). Jio BlackRock\'s ₹18,412 cr of AUM is mostly liquid and money-market funds, which earn little; equity funds and the specialised Prism fund are only starting. The JVs as a group lost ₹19 cr in Q1FY27. **We value all of these at book inside "the rest of the book"**: Motilal Oswal\'s multiples give them ₹130 bn (about ₹20 a share) by March 2028, which is part of what our premium pays for.' },
  ],
};
module.exports = { industry, tailwind, ril, lending, others };
