// INOX India report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./INOXINDIA.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, price, MULT, PEW, PEB, ALT, rating, buyBelow, sellAbove, epsSep, Q1, sector, tpAt, pc1, medTp, mncl } = X;
const tax = 1 - AS.taxRate[1] / 100;
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * tax / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a high-quality, net-cash engineering business priced for a space boom; ${rating} on the house rule`,
  blocks: [
    { callout: `**What you are buying:** India's leading cryogenic-equipment maker, with revenue up from ₹${n0(X.A.sales[2])} cr (FY21) to ₹${n0(X.A.sales[X.b])} cr (FY26) at a 21-23% EBITDA margin, 30%+ returns on capital, net cash, a record ₹${n0(Q1.orderBook)} cr order book and a new plant for ultra-large tanks. Attached to it: one US space customer that now drives the growth story, percentage-of-completion revenue that is running ahead of cash, ~9% of sales to a family company, and no access to the US market until 2028.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS (${n1(X.sepNow)}x Sep-28E). The house rule (own forward median since Apr-2024, ${n1(PEW.med)}x, moved ${pc1(sector)} with the capital-goods peers) gives ${MULT.base}x and {{dcf.tp|inr}}. Even the post-space-order window (${n1(PEB.med)}x) gives ₹${tpAt(ALT.brk)}. Only MNCL's 50x on higher EPS than ours (₹${n0(mncl.tp)}) sits above the price; the median of current targets is ₹${n0(medTp)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Repeat space and launch-infrastructure orders', 'Medium', 'New customers (US, Japan, ISRO\'s third launch pad) or a second programme from the same customer'],
      ['Kandla starts on time and wins mega tanks', 'Medium', 'Commissioning by Jan-2027; LNG mega storage or aerospace orders sized for it'],
      ['Cash catches up with profit', 'Medium', 'Contract assets falling relative to revenue as the space tanks ship in FY28'],
      ['Guidance met despite Q1', 'Medium', 'FY27 revenue growth of 18-20%; H1 total income above ~₹850 cr'],
      ['US entry after Nov-2028', 'Low near term', 'Plans for a US presence once the non-compete ends'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Space orders slip or are cut', 'Medium', 'FY28E revenue and EPS fall sharply; percentage-of-completion revenue could reverse'],
      ['Freight and Gulf disruption persist', 'Medium', '~60% of income is export; ₹32-35 cr of Q1FY27 dispatches slipped'],
      ['US tariffs', 'Medium', 'North and Central America were 26% of FY26 revenue (14% in FY25)'],
      ['Price competition', 'Medium', 'Chart Industries in large tanks; new Indian fabricators and Chinese makers in standard tanks and kegs'],
      ['Related-party dependence', 'Low-medium', 'Sales to INOX Air Products (~9% of revenue) are set between family companies'],
      ['De-rating from ~50x', 'High if growth slows', 'Each 1x of P/E is ~₹' + n0(epsSep.base) + ' a share on our Sep-28E EPS'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The target rests on the house multiple, and the stock has re-rated above it.** ${MULT.base}x is INOX's own history moved by the sector; the market now pays ~${n1(X.sepNow)}x Sep-28E. The post-space-order window gives ${ALT.brk}x (₹${tpAt(ALT.brk)}), MNCL's 50x on our EPS ₹${tpAt(50)}.`,
      `**Biggest swing factors:** the multiple (each 1x is ~₹${n0(epsSep.base)} a share) and the margin (each point of EBITDA margin in FY28-29E moves the target by ~₹${n0(tpPerPp(1))}).`,
      `**Price levels:** on today's target the rule gives BUY below ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)}.`,
      '**What we would do:** we like the business and would own it at a multiple closer to its own history. At ~50x forward the price already assumes the space orders become a recurring line and that cash flow catches up; we would wait for either evidence or a lower price.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order book (Jun-2026)', v: `₹${n0(Q1.orderBook)} cr`, d: `₹${n0(Q1.exportBacklog)} cr export; ~₹400 cr space` },
      { k: 'EBITDA margin FY21-26', v: '21-23%', d: 'steady, not rising' },
      { k: 'Operating cash flow FY26', v: '₹117 cr', d: 'vs ₹343 cr EBITDA; contract assets ₹386 cr' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `forward median since Apr-2024: ${n1(PEW.med)}x; since 14-May-2026: ${n1(PEB.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Cryogenic', 'Very cold: here, temperatures at which gases such as oxygen, nitrogen or natural gas become liquid (below about −150°C)'],
      ['Vacuum-insulated tank', 'A tank inside a tank with a vacuum between them, which keeps heat out'],
      ['LNG / LCNG', 'Liquefied natural gas; LCNG stations turn LNG into compressed gas for vehicles'],
      ['Mini-LNG terminal', 'A small import and storage site that supplies LNG to islands or regions without pipelines'],
      ['ITER / CERN', 'The international fusion-reactor project in France; the European particle-physics laboratory in Geneva'],
      ['AS9100D', 'The quality standard required of aerospace suppliers'],
      ['Percentage of completion (POC)', 'Booking revenue as a long contract is built, rather than on delivery'],
      ['Contract assets', 'Revenue booked in the accounts for work done but not yet billable to the customer'],
      ['Customer advances', 'Cash received from customers before delivery'],
      ['Non-compete', 'A contract term barring a seller from competing with the buyer of a business for a period'],
      ['Related party', 'A company or person connected to the company\'s owners or managers'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation; here before other income (management\'s figure includes it)'],
      ['Forward P/E', 'Share price ÷ next full financial year\'s earnings per share'],
      ['Sep-28E', 'The twelve months to Sep-2028: half FY28E plus half FY29E'],
      ['EV/EBITDA', 'Enterprise value (market value less net cash) ÷ EBITDA'],
      ['DCF', 'Discounted cash flow: today\'s value of future free cash flows'],
      ['Offer for sale (OFS)', 'An IPO in which existing shareholders sell shares; the company raises no money'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY19': '₹193 cr incl. ₹17 cr of exceptional gains.',
  'sales@FY21': '−8%: Covid year.',
  'sales@FY22': '+32%: recovery after Covid.',
  'otherIncome@FY25': '₹48 cr incl. ₹20.6 cr mutual-fund gains.',
  'sales@FY26': '+22%: Bahamas mini-LNG terminal lifted LNG.',
  'cfo@FY26': '₹117 cr: contract assets +₹212 cr on POC projects.',
  'dep@FY26': '₹34 cr: Savli plant and leased trailers in Brazil.',
  'sales@FY27E': 'Q1 freight hit; space orders on POC from H2.',
  'sales@FY28E': 'US space tanks dispatched; Kandla running.',
  'cfo@FY27E': 'Working capital held at FY26\'s ~28% of revenue.',
};

module.exports = { risks, glossary, statementNotes };
