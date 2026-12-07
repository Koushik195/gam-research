// Blue Star report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./BLUESTARCO.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, n2, price, MULT, ALT, PE, PEB, rating, buyBelow, sellAbove, medTp, epsSep, Q1, sector5, pc1 } = X;
const tax = 0.75;
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * tax / F.shares;
const tpAt = m => n0(Math.round(m * epsSep.base / 5) * 5);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good business at ${n1(X.sepNow)}x Sep-28E EPS; ${rating} on price, with a regime-break caveat`,
  blocks: [
    { callout: `**What you are buying:** India's leading listed MEP contractor with ~30% of data-centre MEP and a record ₹${n0(Q1.orderBook)} cr order book, plus the No. 3-4 room-AC brand (~14% share) with its own factories. Revenue should grow in the mid-teens for years. You are also buying thin margins (EBITDA never above 7.5%), a projects balance sheet that ties up cash, and a room-AC business that has just shown it cannot raise prices when rivals do not.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS. Since April 2021 the stock has had a median forward P/E of ${n1(PE.med)}x (before one-offs); since April 2024, ${n1(PEB)}x. Appliance and electrical peers now trade ${pc1(sector5)} below their five-year medians. The street's median target (₹${n0(medTp)}) needs 40-50x on FY28E EPS of ₹36-41: the 2024-25 multiple on margins Blue Star has not yet shown it can hold. **The caveat:** if the post-2024 re-rating is permanent, the same method gives ~₹${tpAt(ALT.postBreak)}; our rating rests on the house window, and we say so.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Unitary EBIT back above 8% without a heatwave', 'Low-medium', 'Q3FY27 and Q4FY27 against 8.5% and 10.4% last year; price rises held into summer 2027'],
      ['Data-centre revenue ahead of guidance', 'Medium', '₹1,350-1,400 cr in FY27, ~₹2,100 cr in FY28; Segment 1 EBIT moving above 7%'],
      ['Peers re-rate', 'Medium', 'Havells and Whirlpool are 40%+ below their five-year medians; a sector recovery lifts our multiple mechanically'],
      ['Exports scale', 'Low-medium', 'USD100 mn a year extra from FY28, subject to US tariffs'],
      ['A lower price', '–', `Below ~₹${n0(sellAbove)} the rule gives HOLD; below ~₹${n0(buyBelow)}, BUY`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Another short or wet summer', 'Medium', 'FY26 showed the cost: Unitary revenue −5%; Q1FY27 showed the hangover. Our bear case has FY28E EPS of ₹{{scen.bear.eps.1|n1}}'],
      ['Room-AC price war', 'Medium-high', 'A dozen brands, PLI incentives passed into prices, old stock sold cheaply; each point of Unitary margin is ~₹2.5 of FY28E EPS'],
      ['Commodity and rupee costs', 'Medium', '~40% of the bill of materials imported; a ~13% cost rise in early 2026 was only ~5% recovered'],
      ['Project execution and receivables', 'Medium', 'Fixed-price contracts absorb cost escalation; ₹2,863 cr of receivables and contract assets; the WJT arbitration claim (~₹462 cr)'],
      ['Data-centre cycle', 'Medium', 'Management itself expects "a huge rush, then a dip"; orders could slow after FY28'],
      ['Valuation regime', 'Medium', `If the market keeps paying the post-2024 ${n1(PEB)}x, our target is too low; if it reverts to the 2021-24 range (yearly medians 29-33x), even ${MULT.base}x is generous`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating is about price and about which history is normal.** The same method gives HOLD below ~₹${n0(sellAbove)} and BUY below ~₹${n0(buyBelow)}. On the post-2024 window alone it would give ~₹${tpAt(ALT.postBreak)}; on the 2021-24 years alone it would be lower than our target.`,
      `**This is a margin-and-multiple call against a street that is mostly Hold-to-Buy.** Our FY28E EPS is 8-20% below brokers' and our multiple well below their 40-50x. If Unitary margins return to 8%+ and peers re-rate, the bull case ({{scen.bull.tp|inr}}) is the right number.`,
      `**Biggest swing factors:** the multiple (each 1x is ~₹${n0(epsSep.base)} a share) and the margin (each point of EBITDA margin in FY28-29E moves the target by ~₹${n0(tpPerPp(1))}).`,
      '**Owners of the stock** hold a well-run company in two growing markets. We would not pay 42x Sep-28E EPS for a 7% EBITDA margin; we would reduce into strength and revisit after summer 2027 shows whether room-AC pricing has recovered.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order book', v: `₹${n0(Q1.orderBook)} cr`, d: `Jun-2026, +${n1(Q1.orderBookYoY)}%` },
      { k: 'Unitary EBIT margin', v: `${n1(Q1.upMargin)}%`, d: 'Q1FY27; 10.4% in Q4FY26' },
      { k: 'EBITDA margin', v: '7.5%', d: 'FY26, the highest in seven years' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `forward median since 2021: ${n1(PE.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['EMP & CAC', 'Electro-Mechanical Projects and Commercial Air-Conditioning Systems: Segment 1'],
      ['Unitary Products (UCP / UP)', 'Room air conditioners, commercial refrigeration and other cooling appliances: Segment 2'],
      ['PEIS', 'Professional Electronics and Industrial Systems: Segment 3'],
      ['MEP', 'Mechanical, electrical, plumbing and fire-fighting work in a building or plant'],
      ['VRF', 'Variable refrigerant flow: a multi-room commercial air-conditioning system'],
      ['Chiller', 'A large machine that cools water for central air conditioning, used in data centres and big buildings'],
      ['Order book / order inflow', 'Contracts won but not yet billed / new contracts won in a period'],
      ['Segment result', 'Segment profit as reported. Blue Star allocates depreciation to segments, so it is EBIT; adding segment depreciation gives segment EBITDA'],
      ['EBITDA', 'Profit before interest, tax, depreciation and other income'],
      ['QIP', 'Qualified institutions placement: a sale of new shares to institutional investors'],
      ['Exceptional item', 'A one-off gain or charge shown separately (FY23 land sale; FY26 Labour-Code charge)'],
      ['BEE label', 'The Bureau of Energy Efficiency\'s star rating; new norms from January 2026'],
      ['PLI', 'Production-linked incentive: a government subsidy for making components in India'],
      ['Forward P/E', 'Share price divided by the next full financial year\'s earnings per share'],
      ['Sep-28E', 'The 12 months to September 2028: half of FY28E plus half of FY29E'],
      ['Sector move', 'How far listed peers\' P/E multiples stood from their own five-year medians on 30-Sep-2026'],
      ['Regime break', 'A lasting change in how the market values a stock, which makes a long-run median less representative'],
      ['DCF / ROE / ROCE', 'Discounted cash flow / return on equity / return on capital employed'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '−20%: Covid lockdown in the peak summer quarter.',
  'sales@FY22': '+42%: recovery; projects +44%, Unitary +39%.',
  'sales@FY23': '+32%: projects and room ACs both strong.',
  'otherIncome@FY23': 'Includes the ₹170.81 cr exceptional gain on the sale of freehold land.',
  'pat@FY23': '₹401 cr includes ~₹139 cr after tax from the land sale; ~₹261 cr before it.',
  'sales@FY24': '+21%: room ACs passed 1 mn units; QIP of ₹1,000 cr in September 2023.',
  'sales@FY25': '+24%: heatwave summer; Unitary +22%, projects +27%.',
  'pat@FY25': '+43%: record year; margin 7.3%.',
  'sales@FY26': '+3.6%: early monsoon, GST-cut deferral and the energy-label change; Unitary −5.1%, projects +12.8%.',
  'otherIncome@FY26': 'Net of the ₹38.8 cr Labour-Code exceptional charge (other income itself was ₹61.9 cr).',
  'cfo@FY26': '₹154 cr: receivables and working capital rose; net cash fell from ₹640 cr to ₹176 cr.',
  'ebitdaMargin@FY27E': 'Q1FY27 Unitary EBIT 2.9%; guidance over 6.5% for the year.',
  'otherIncome@Q3FY26': 'Includes the ₹56.35 cr estimated Labour-Code charge (exceptional).',
  'otherIncome@Q4FY26': 'Includes a ₹17.55 cr write-back of the Labour-Code estimate.',
  'sales@Q2FY26': '+6%: Unitary −9.5% as buyers waited for the GST cut.',
  'opm@Q4FY26': '8%: advertising held back before a late summer; Unitary EBIT 10.4%.',
  'sales@Q1FY27': '+13%: room ACs +21% in value; commercial refrigeration −15%.',
  'opm@Q1FY27': '5.2%: only ~5% of a ~13% cost rise passed on; heavy schemes to regain share.',
};

module.exports = { risks, glossary, statementNotes };
