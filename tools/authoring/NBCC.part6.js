// NBCC report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./NBCC.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, AS, n0, n1, n2, pc1, price, OWN, OWNR, MULT, ALT, altTp, epsSep, rating, ratingAt, buyBelow, sellAbove, b, medTp, Q1, FY26, sepNow, trailPe, trailPeX, subsets, sector5, peerPeMed, peerPeMin, peerPeMax, mcap, D, TRE0, shares, yr } = X;
const peMult = MULT.base, tx = 1 - AS.taxRate[1] / 100, B = FY26.balance;
const eps1pp = y => F.sales[y] * 0.01 * tx / shares, eps1ppSep = (eps1pp(1) + eps1pp(2)) / 2;
const eps100 = 100 * tx / shares; // Rs100 cr of pre-tax income in EPS
const stake51 = (D.ownership.categoriesPct.promoter - 51) / 100 * mcap;
const rev10 = (F.sales[1] + F.sales[2]) / 2 * 0.10 * F.ebitdaMargin[1] / 100 * tx / shares; // 10% of revenue at our margin

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a real franchise and a slow order book, at about a fair price',
  blocks: [
    { callout: `**What you are buying:** the government's project manager for buildings and colony redevelopment: ₹${n0(Q1.orderBook)} cr of orders handed to it without price bids, no debt, a return on equity of ${n1(A.roe[b])}%, about 1,100 employees, court mandates no competitor is given, and a dividend set by government rule. Also: an order book of which only ₹${n0(Q1.running)} cr is being built, a fee margin of about 5% that one large marketing fee lifted to 6.9% for a quarter, an exceptional item in each of the last five years, guidance that was missed in FY26, a board short of independent directors, and a new habit of buying property with the company's own cash.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(trailPe)}x the last four quarters' reported earnings (${n1(trailPeX)}x before exceptional items), ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x our FY28E EPS, and ${n1(price / F.bvps[0])}x Mar-27E book value. The ₹${n0(A.cash[b])} cr of cash on the balance sheet is mostly clients' money; what the company calls its own, with seed money, is about ₹${n1(TRE0 / shares)} a share. The stock has fallen 38% from its June 2025 peak and now trades close to the multiple the house rule gives (${peMult}x Sep-28E; the market pays ${n1(sepNow)}x).` },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The yet-to-start order book stays idle (approvals, seed money, weak property auctions)', 'Medium-High', `₹${n0(Q1.yetToStart)} cr has not started. Each 10% of revenue is ~₹${n2(rev10)} of Sep-28E EPS at our margin. Our bear case gives {{scen.bear.tp|inr}}`],
      ['Margin falls back to FY24-26 levels once the Bharat Business Park fees are booked', 'Medium', `Each 1pp of margin is ~₹${n2(eps1ppSep)} of Sep-28E EPS (${Math.round(eps1ppSep / epsSep.base * 100)}%), or ₹${n0(Math.round(eps1ppSep * peMult))} a share at ${peMult}x`],
      ['Own real estate goes wrong again', 'Medium', `About ₹1,374 cr committed to one tower; ₹${n0(B.inventories)} cr of inventory; Green View has cost ₹${n0(B.greenViewCumulative)} cr in provisions and write-offs so far, with a ₹750 cr recovery suit and 16 other cases pending`],
      ['Seed money is not repaid on time', 'Low-Medium', `₹${n0(B.seedMoney.amrapali)} cr due from the Amrapali projects on 31-Mar-2027 was already extended by a year; it is ₹${n1(B.seedMoney.amrapali / shares)} a share`],
      ['Government moves more work to open tender', 'Low-Medium', 'The subsidiaries earned about 2% where they had to quote a price; the parent\'s fee rests on nomination'],
      ['More exceptional charges, or claims crystallise', 'Medium', `Claims not acknowledged as debt ₹${n0(B.contingentClaims)} cr (standalone); exceptional losses of ₹73-170 cr a year before tax in FY22-25`],
      ['The government sells more shares', 'Low-Medium', `It holds 61.75%; selling down to 51% would be about ₹${n0(Math.round(stake51 / 100) * 100)} cr of stock (our arithmetic). No sale has been announced in the sources we read`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would prove us wrong', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Management delivers its guidance: ₹16,000-17,000 cr of revenue and ₹1,100-1,200 cr of profit in FY27', 'Low-Medium', 'Q2FY27 revenue and work awarded to contractors (₹20,000-25,000 cr aimed for the year). Our bull case gives {{scen.bull.tp|inr}}'],
      ['EBITDA margin holds at 6.5-7% without one-time marketing fees', 'Low-Medium', 'Quarterly margin after the Bharat Business Park sale; proceeds of the residential auctions from August 2026'],
      ['The stalled state projects start (Jammu & Kashmir, Maharashtra) and Supertech is tendered', 'Medium', 'The "running" part of the order book against ₹33,241 cr at June 2026'],
      ['The tower and Ghitorni turn out to be bargains', 'Possible', 'Rent or resale value of the tower against ₹1,374 cr; the Ghitorni lease deed'],
      ['The market goes on paying the multiples of 2024-25', 'Possible', `On the post-2023 window the target would be ₹${n0(altTp.post)}; on reported EPS ₹${n0(altTp.reported)}; with the government-owned peer group ₹${n0(altTp.psu)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating would change at:** SELL above ~₹${n0(sellAbove)} and BUY below ~₹${n0(buyBelow)} on today's numbers. The price is ₹${n0(price)}, so the rating is close to the SELL line on our base multiple; on the reported-EPS reading of the rule (₹${n0(altTp.reported)}) it is close to the BUY line. The street's median target is ₹${n0(medTp)}, from two notes written in February 2026.`,
      `**The target is a range, and we say so.** ₹${n0(V.tp)} on EPS before exceptional items (${peMult}x); ₹${n0(altTp.reported)} on reported EPS (${ALT.reported}x); ₹${n0(altTp.post)} on the post-2023 window; ₹${n0(altTp.pre)} on the pre-2023 window. We publish the first and would hold the stock rather than add or sell at this price.`,
      `**Biggest swing factors:** margin (1pp = ~₹${n2(eps1ppSep)} of EPS), revenue (10% = ~₹${n2(rev10)}), income on cash and floats (₹100 cr = ~₹${n2(eps100)} of EPS) and the multiple (one turn = ₹${n1(epsSep.base)} a share).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order book running / total', v: `₹${n0(Q1.running)} / ${n0(Q1.orderBook)} cr`, d: `${Math.round(Q1.running / Q1.orderBook * 100)}% is being built` },
      { k: 'EBITDA margin, FY26 / Q1FY27', v: `${n1(A.ebitdaMargin[b])}% / ${n1(X.qq('Q1FY27').ebitda / X.qq('Q1FY27').rev * 100)}%`, d: 'we model {{F.ebitdaMargin.0|pct}}-{{F.ebitdaMargin.2|pct}}; management 6.5-7%' },
      { k: 'EPS, FY26 before exceptional / FY29E', v: `₹${yr('FY26').epsBefore.toFixed(2)} / ₹{{F.eps.2|n2}}`, d: `reported FY26 ₹${A.eps[b].toFixed(2)}` },
      { k: 'Own cash and seed money', v: `₹${n0(TRE0)} cr`, d: `of ₹${n0(B.bankTotal)} cr in the bank` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['PMC', 'Project management consultancy: planning, tendering and supervising a project for a client for a fee. At NBCC the project cost passes through revenue.'],
      ['Nomination', 'A government client gives NBCC a project without inviting price bids and agrees a fee.'],
      ['Redevelopment / self-financing model', 'Rebuilding an old government colony and paying for it by selling part of the land or the new built space, instead of from the budget.'],
      ['GPRA', 'General Pool Residential Accommodation: central-government staff housing colonies in Delhi, seven of which are being redeveloped.'],
      ['Marketing fee', 'A fee NBCC earns on the value of property it sells on a client\'s behalf, on top of the PMC fee.'],
      ['Seed money', 'Money lent to start a project before its own sales bring in cash; repaid from those sales.'],
      ['EPC', 'Engineering, procurement and construction: building at a fixed price on the contractor\'s own account.'],
      ['Order book: running / yet to start', 'Running projects have been awarded to contractors and are being built; the rest are mandates awaiting approvals, funding or tenders.'],
      ['Business secured', 'New mandates received in a period (the company\'s term for order inflow).'],
      ['Client money / float', 'Advances from clients and deposits from contractors that NBCC holds until they are spent or returned.'],
      ['Exceptional item', 'A large one-time gain or loss shown separately in the accounts.'],
      ['Emphasis of matter', 'A paragraph in which the auditor points to a disclosed matter without qualifying the opinion.'],
      ['PSU / Navratna', 'Public-sector undertaking: a government-controlled company. Navratna is a status that gives its board more freedom to invest.'],
      ['Minorities', 'The share of a subsidiary\'s profit and net worth that belongs to its other shareholders (here 49% of HSCL).'],
      ['Sector move', 'How far the peer group\'s P/E today stands from each peer\'s own five-year median; we apply the median move to NBCC\'s own multiple.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['P/E, EV/EBITDA, DCF', `Price ÷ EPS; enterprise value (market value less the company's own net cash) ÷ EBITDA; discounted cash flow (here at ${n1(V.ke)}%).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY20': '₹78 cr: lower revenue and a 66% tax charge.',
  'sales@FY21': '−14%: pandemic year.',
  'otherIncome@FY23': 'Includes −₹170 cr of exceptional items.',
  'cfo@FY23': '−₹374 cr: client advances spent on their projects.',
  'otherIncome@FY24': 'Includes −₹164 cr of exceptional items.',
  'sales@FY25': '+15.7%.',
  'otherIncome@FY26': 'Includes the ₹80 cr Kochi reversal and a ₹42 cr plot-sale gain.',
  'pat@FY26': '+33% reported; about +7% before exceptional items.',
  'opm@Q4FY25': '6%: the March quarter is the strongest.',
  'otherIncome@Q4FY25': 'Includes −₹96 cr of exceptional items.',
  'otherIncome@Q3FY26': 'Includes the ₹80 cr Kochi reversal.',
  'sales@Q1FY27': '−5.6%: parent +10%, subsidiaries down.',
  'opm@Q1FY27': '7%: marketing fees on Bharat Business Park.',
  'sales@FY27E': 'GAM: +9% (management: ₹16,000-17,000 cr).',
  'ebitdaMargin@FY27E': 'GAM: 5.8% (management: 6.5-7%).',
  'capex@FY27E': 'Includes the Bharat Business Park tower.',
};

module.exports = { risks, glossary, statementNotes };
