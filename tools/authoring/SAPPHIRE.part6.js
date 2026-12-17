// Sapphire Foods report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./SAPPHIRE.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, n2, pc1, price, shares, evMULT, evALT, evAt, HEV, rating, buyBelow, sellAbove, medTp, ebitdaSep28, Q1, evSepNow, preMultAt, V, mv, sectorEv, sens, SW, C, rawTp, rawUp } = X;
const J = C.business.storesJun26;
const tpPerPp = pp => evMULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 / shares; // TP change for 1pp of Sep-28E EBITDA margin

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: ${rating} on Sapphire's own numbers; the swap into Devyani is worth more if you believe our Devyani target`,
  blocks: [
    { callout: `**What you are buying:** Yum!'s second franchisee in India, with exclusive KFC and Pizza Hut rights in the south and west, ${n0(J.total)} restaurants, a KFC business back to same-store growth (+${Q1.kfc.sssg}% in Q1FY27) with after-rent EBITDA up ${Q1.adjEbitdaGrowthPct}%, the leading international chain in Sri Lanka, no bank debt, and, if the CCI and the NCLT approve, 1.77 Devyani shares for each share. You are also buying ${J.pizzaHut} Pizza Huts that lose money, profits close to zero after depreciation and rent, and a return on capital of 4%.` },
    { callout: `**What you are paying:** ₹${n2(price)} is ${n1(evSepNow)}x Sep-28E EBITDA and ≈${n1(preMultAt(price))}x after-rent EBITDA on the street's basis, against a ${n1(HEV.med)}x forward median since April 2022; QSR peers are ${Math.abs(Math.round(sectorEv))}% below their own medians over the same period. On earnings (${n0(price / F.eps[1])}x FY28E EPS) and on cash flows (DCF ₹${n0(mv('dcf').value)}) the stock is not cheap. Against the swap value (₹${n0(SW.atMkt)}) it trades ${n1(-SW.gapNow)}% lower.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Merger approved (CCI, then NCLT)', 'Medium-High', `The stock then is 1.77 Devyani shares: ₹${n0(SW.atMkt)} at Devyani's 30-Sep price, ₹${n0(SW.atTp)} at our Devyani target; the ${n1(-SW.gapNow)}% discount should close`],
      ['KFC same-store sales hold at 5% or more and daily sales pass ₹125k', 'Medium', `SSSG +${Q1.kfc.sssg}% and ₹${Q1.kfc.adsK}k in Q1FY27; restaurant margin ${Q1.kfc.romPct}% against 19.7% in FY24`],
      ['Pizza Hut restaurant margin turns positive', 'Low-Medium', `${String(Q1.ph.romPct).replace('-', '−')}% in Q1FY27; management waits for one franchisee to run the brand`],
      ['QSR peers re-rate', 'Medium', `The sector move is ${pc1(sectorEv)}; at ${pc1(sens.exDevyani)} (without Devyani) the multiple would be ${evALT.exDev}x and the value ₹${n0(evAt(evALT.exDev))}`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Merger delayed or blocked', 'Low-Medium', 'The stock would fall back on its own numbers (our target) and lose the Pizza Hut fix and the synergy story; the scheme\'s long-stop terms were not read (data gap)'],
      ['Devyani\'s share price falls', 'Medium', 'Sapphire has followed 1.77 Devyani shares since January 2026: each ₹10 on Devyani is ₹17.7 on the swap value'],
      ['KFC same-store sales slip back to zero (value offers lose their pull, aggregators\' own meals, new chicken chains)', 'Medium', 'India margin flat; our bear case {{scen.bear.tp|inr}}'],
      ['Gas, wage and rent inflation, and the Labour Codes', 'Medium', 'Management passes on only 50-60% of input inflation and plans no further price increases'],
      ['Yum! terms', 'Low-Medium', `Royalty ${C.business.royaltyFY26.pctOfRevenue}% of revenue; expansion needs Yum!'s approval; development agreements are being rewritten for the merged company`],
      ['Lease liabilities grow with the store count', 'High', `The model holds them flat; the FY26 pace to Sep-28 would take ~₹${n0(-X.leaseGrowthAdj)} off the target`],
      ['Sri Lanka (economy, wages, currency)', 'Medium', '16% of revenue; margin fell 0.7 points in Q1FY27 on wage and energy costs'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText} Before rounding to ₹5 the value is ₹${n2(rawTp)} (${pc1(rawUp)}); the rating does not turn on the rounding.`,
      `**We would move to BUY below ~₹${n0(buyBelow)}** and to SELL above ~₹${n0(sellAbove)} on today's numbers.`,
      `**The rating depends on which peers set the sector move.** The base uses the house QSR set, whose median (${pc1(sectorEv)}) is Devyani, the company Sapphire is merging into. Leave Devyani out and the same rule gives ${evALT.exDev}x and ₹${n0(evAt(evALT.exDev))}, a BUY; add Restaurant Brands Asia and it gives ${evALT.withRba}x. We publish the rule as written and show the rows.`,
      `**It also disagrees with our Devyani call.** We rate Devyani BUY with a ₹${n0(SW.devTp)} target; 1.77 such shares are ₹${n0(SW.atTp)}. An investor who shares that view and expects the merger to complete should prefer Sapphire shares at an ${n1(-SW.gapNow)}% discount to the swap value over Devyani shares; an investor who does not should rely on the ₹{{dcf.tp|num}}.`,
      `**Biggest swing factors:** the multiple (each 1x of Sep-28E EBITDA is ~₹${n0(ebitdaSep28 / shares)} a share) and the margin (each point of Sep-28E EBITDA margin moves the target by ~₹${n0(tpPerPp(1))}).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'KFC India same-store sales', v: `+${Q1.kfc.sssg}%`, d: 'Q1FY27; negative from Q1FY25 to Q2FY26' },
      { k: 'Margin after rent', v: `${Q1.adjEbitdaMarginPct}%`, d: `Q1FY27; ${Q1.q1fy26.adjEbitdaMarginPct}% a year earlier` },
      { k: 'EV ÷ Sep-28E EBITDA', v: `${n1(evSepNow)}x`, d: `our multiple ${evMULT.base}x; median since Apr-2022 ${n1(HEV.med)}x forward` },
      { k: 'Discount to swap value', v: `${n1(-SW.gapNow)}%`, d: `1.77 × Devyani ₹${n2(SW.devPx)} = ₹${n0(SW.atMkt)}` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['QSR', 'Quick-service restaurant: fast food sold over the counter, for dine-in, takeaway or delivery.'],
      ['Franchisee', 'A company that runs restaurants under another company\'s brand (here Yum!\'s KFC, Pizza Hut and Taco Bell) for a royalty and fees.'],
      ['Ind AS 116', 'The accounting rule for leases: store rent is booked as depreciation of a right-of-use asset plus interest on a lease liability, not as an operating cost.'],
      ['EBITDA (reported, post-Ind AS)', 'Earnings before interest, tax, depreciation and amortisation as reported; under Ind AS 116 it excludes rent.'],
      ['Adjusted EBITDA (pre-Ind AS 116)', 'EBITDA after deducting rent; the measure most brokers\' multiples use.'],
      ['Restaurant margin (restaurant EBITDA)', 'Store-level profit of a brand after food, staff, rent, utilities, marketing and royalty, before head-office costs.'],
      ['SSSG', 'Same-store sales growth: revenue growth of stores open at least a year.'],
      ['ADS', 'Average daily sales per store.'],
      ['Offer for sale', 'An IPO in which existing shareholders sell their shares; the company receives nothing.'],
      ['SOTP', 'Sum of the parts: each part valued separately, then debt deducted.'],
      ['Swap ratio / swap value', 'Shares of the acquirer given for each share of the company merged into it (177 Devyani for 100 Sapphire); the swap value is 1.77 times Devyani\'s share price.'],
      ['Appointed date', 'The date from which a merger takes effect in the accounts once approved (here 1-Apr-2026).'],
      ['NCLT / CCI', 'National Company Law Tribunal (sanctions mergers) / Competition Commission of India (approves combinations).'],
      ['EV/EBITDA, P/E', 'Enterprise value (market value plus debt including leases, less cash) ÷ EBITDA; share price ÷ earnings per share.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own median multiple on the valuation date.'],
      ['DCF', 'Discounted cash flow valuation; here with lease payments in the cash flow.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': '+69%: recovery from Covid lockdowns (FY21 −24%); listed 18-Nov-2021.',
  'pat@FY23': '₹233 cr includes a deferred tax asset on past losses; profit before tax was ₹108 cr.',
  'ebitdaMargin@FY23': '19.0%: the peak, before KFC same-store sales turned negative.',
  'pat@FY24': '₹53 cr: KFC restaurant margin still 19.7%, Pizza Hut 4.9%.',
  'pat@FY25': '₹19 cr to owners after ₹15 cr of exceptional items.',
  'ebitdaMargin@FY26': '15.2% (Screener): Pizza Hut restaurant margin −3.3%, KFC 16.3%.',
  'otherIncome@FY26': 'Company other income ₹28 cr less ₹24 cr of exceptional items (merger costs, Labour Code).',
  'pat@FY26': '−₹32 cr to owners; −₹13 cr before tax and exceptional items.',
  'cfo@FY26': 'Before ₹127 cr of lease principal and ₹120 cr of lease interest (financing cash flow).',
  'capex@FY27E': 'Forecast capex includes lease principal (₹140 cr in FY27E); cash capex ₹320 cr.',
  'sales@Q1FY27': '+15%: best growth in 11 quarters; KFC +17%.',
  'opm@Q1FY27': '15.7% before rent (Screener); 8.4% after rent (7.1% a year earlier).',
  'pat@Q1FY27': '₹14 cr against a loss of ₹1.7 cr.',
};

module.exports = { risks, glossary, statementNotes };
