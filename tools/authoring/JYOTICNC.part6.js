// Jyoti CNC report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./JYOTICNC.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, price, MULT, PEW, PEB, ALT, rating, buyBelow, sellAbove, epsSep, Q1, sector, tpAt, pc1, medTp } = X;
const tax = 1 - AS.taxRate[1] / 100;
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * tax / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good Indian business with an unresolved French problem; ${rating} on the house rule, with a large caveat`,
  blocks: [
    { callout: '**What you are buying:** India\'s largest listed CNC machine-tool maker, with a 27-29% standalone EBITDA margin, a ₹4,848 cr order book, a new plant that nearly triples capacity, and a market that still imports ~60% of its machines. Attached to it: Huron, a small loss-making French maker under a criminal export-control investigation, and a balance sheet whose working capital has absorbed every rupee of profit since the IPO.' },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS (${n1(X.sepNow)}x Sep-28E). The house rule (own forward median since May-2024, ${n1(PEW.med)}x, moved ${pc1(sector)} with the capital-goods peers) gives ${MULT.base}x and {{dcf.tp|inr}}. But the window is dominated by the 2024-25 enthusiasm; since the investigation the stock has traded at ${n1(PEB.med)}x forward, and the street pays 34-39x on higher EPS than ours (median target ₹${n0(medTp)}). Our EV/EBITDA and DCF cross-checks are well below the price.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['The new plant ramps on time', 'Medium', 'Machines sold per quarter above ~2,000 by Q4FY27; foundry running'],
      ['Cash flow finally arrives', 'Medium', 'Operating cash flow ≥ 50% of EBITDA in FY27 as guided; inventory and unbilled revenue falling relative to revenue'],
      ['Huron licences clear', 'Medium', 'The deferred ₹67 cr plus Q1\'s machines billed; Huron EBITDA 8-10%'],
      ['Investigation closed without charges', 'Low near term', 'No timeline given; 50+ European cases unresolved'],
      ['EMS and defence orders', 'Medium', 'EMS order book moving off ~₹700 cr; MBDA and other European defence orders'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Adverse finding at Huron (fines, export bans, charges against staff)', 'Unknown', 'Write-down of the ₹502 cr invested in and lent to Jyoti SAS; reputational damage with Western defence customers'],
      ['Controller licences tightened (Siemens/Fanuc)', 'Low-medium', '5-axis exports and some defence work delayed'],
      ['Capex cycle turns', 'Medium over 2-3 years', 'Machine tools fall fast in a downturn (Jyoti\'s revenue −45% FY19-FY21) with high fixed costs and debt'],
      ['Working capital keeps rising', 'High on history', 'Debt rises toward the 2x EBITDA ceiling; equity dilution'],
      ['Price competition in entry-level machines', 'Medium', 'BFW\'s new capacity, Taiwanese and Chinese imports; realisation falls faster than ₹30 lakh'],
      ['Pledged promoter shares', 'Low-medium', 'Forced selling in a sharp fall'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The target rests on the house multiple, and it is the most fragile part of this report.** ${MULT.base}x is far above the street's 34-39x; the post-investigation window gives ${ALT.brk}x (₹${tpAt(ALT.brk)}), the street's 39x on our EPS ₹${tpAt(39)}. Our EPS are ~20% below the street, so the gap is all multiple.`,
      `**Biggest swing factors:** the multiple (each 1x is ~₹${n0(epsSep.base)} a share) and the margin (each point of EBITDA margin in FY28-29E moves the target by ~₹${n0(tpPerPp(1))}).`,
      `**Price levels:** on today's target the rule gives BUY below ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)}.`,
      '**What we would do:** the rule says BUY, and the Indian business deserves a premium. In practice we would size a position small until two things are visible: the new plant shipping at the guided pace and cash flow turning positive. The Huron investigation is a binary risk we cannot price.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order book (Jun-2026)', v: `₹${n0(Q1.orderBook)} cr`, d: '2.3x FY26 revenue; 38% aerospace and defence' },
      { k: 'Capacity after Sep-2026', v: '16,000', d: 'machines a year, from 6,000' },
      { k: 'Free cash flow FY24-26', v: '−₹847 cr', d: 'inventory 453 days; unbilled revenue ₹613 cr' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `forward median since May-2024: ${n1(PEW.med)}x; since 13-Apr-2026: ${n1(PEB.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['CNC machine tool', 'A machine that cuts or shapes metal under computer (numerical) control'],
      ['5-axis machine', 'A machine that moves the tool or part along five axes at once, so complex shapes (blades, aircraft parts) can be cut in one set-up'],
      ['Dual-use goods', 'Goods with both civil and military uses; their export from the EU needs a licence'],
      ['End-user certificate', 'A document naming the final user of an exported machine; needed for an export licence'],
      ['Percentage of completion (POCM)', 'Booking revenue as a long contract is built, rather than on delivery'],
      ['Unbilled revenue', 'Revenue booked in the accounts but not yet invoiced to the customer'],
      ['Order book', 'Orders received but not yet delivered'],
      ['Realisation', 'Average revenue per machine sold'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation; here before other income'],
      ['Forward P/E', 'Share price ÷ next full financial year\'s earnings per share'],
      ['Sep-28E', 'The twelve months to Sep-2028: half FY28E plus half FY29E'],
      ['EV/EBITDA', 'Enterprise value (market value plus net debt) ÷ EBITDA'],
      ['DCF', 'Discounted cash flow: today\'s value of future free cash flows'],
      ['Emphasis of matter', 'An auditor\'s note drawing attention to an issue without qualifying the opinion'],
      ['Pledge', 'Shares given as security for a loan; the lender can sell them if the loan is not repaid'],
      ['ECMS', 'Electronics Component Manufacturing Scheme: a government capex incentive for electronics components'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY20': '−29%: capex slowdown; then Covid.',
  'pat@FY21': '−₹77 cr: revenue fell to ₹532 cr on a fixed cost base.',
  'sales@FY24': '+44%: demand recovery and capacity; IPO in Jan-2024.',
  'ebitdaMargin@FY24': '22.5%: operating leverage and mix (aerospace and defence).',
  'pat@FY24': '₹151 cr: first profit after four loss years.',
  'interest@FY25': '₹42 cr: IPO money repaid debt.',
  'cfo@FY25': '−₹105 cr: receivables doubled, unbilled revenue rose.',
  'sales@FY26': '+15%: capacity full; ₹67 cr Huron revenue reversed in Q4.',
  'otherIncome@FY26': '₹60 cr incl. ₹43 cr forex gain.',
  'capex@FY26': '₹323 cr: the 10,000-machine plant.',
  'cfo@FY26': '₹54 cr after ₹33 cr seized at Huron; inventory +₹266 cr.',
  'eps@FY27E': 'Interest and depreciation on the new plant; no forex gains.',
  'cfo@FY27E': 'Working capital held at FY26\'s 89% of revenue.',
};

module.exports = { risks, glossary, statementNotes };
