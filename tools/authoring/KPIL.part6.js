// KPIL report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./KPIL.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, V, A, AS, n0, n1, pc1, price, OWN, MULT, ALT, altTp, epsSep, rating, buyBelow, sellAbove, b, medTp, Q1, FY26, A26, stMult, tpAt, sepNow, trailPe, sector5, subsets, SOTP } = X;
const peMult = MULT.base, tx = 1 - AS.taxRate[1] / 100, GV = C.governance;
const eps1pp = y => F.sales[y] * 0.01 * tx / F.shares, eps1ppSep = (eps1pp(1) + eps1pp(2)) / 2;
const eps100 = 100 * tx / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good contractor at a full price; the rating is HOLD on most ways of setting the multiple',
  blocks: [
    { callout: `**What you are buying:** one of India's largest power-transmission contractors, with a buildings business of similar quality beside it, a ₹${n0(Q1.orderBook)} cr order book (${n1(Q1.orderBook / A26.rev)} years of revenue), net debt of only ₹${n0(Q1.netDebt)} cr, ${Q1.nwcDays} days of working capital and an AA+ rating. Also: an EBITDA margin that has been about 8% for five years, a return on equity of ${n1(A.roe[b])}%, an order book that has not grown for 15 months, ₹${n0(Q1.waterDues)} cr of slow water dues, a record of losing money outside the core (Brazil, roads), and promoters who have pledged a quarter of their shares.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(trailPe)}x the last four quarters' earnings, ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x our FY28E EPS, within 5% of the highest weekly close on record. Since April 2021 the market has paid a median ${n1(OWN.med)}x next-year earnings; our rule applies ${peMult}x to Sep-28E EPS of ₹${n1(epsSep.base)} and gets {{dcf.tp|inr}}. Brokers pay ${stMult}x and get a median ₹${n0(medTp)}. The earnings recovery of FY26 is already in the price; what is left is the growth from here.` },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Order intake stays below revenue: Middle East oil & gas awards slip again, water stays frozen', 'Medium', 'Growth falls to 6-7%; our bear case (margin 7.7-8.0%, ' + MULT.bear + 'x) gives {{scen.bear.tp|inr}}'],
      ['Margin slips on the fixed-price half of the book (labour, diesel, metals, freight)', 'Medium', `Each 1pp of margin is ~₹${n1(eps1ppSep)} of Sep-28E EPS (${Math.round(eps1ppSep / epsSep.base * 100)}%), about ₹${n0(Math.round(eps1ppSep * peMult / 5) * 5)} a share at ${peMult}x`],
      [`Jal Jeevan Mission dues (about ₹${n0(Q1.waterDues)} cr) need provisions`, 'Low-Medium', `A ₹300 cr write-off is ~₹${n1(300 * tx / F.shares)} a share, about a fifth of one year's EPS`],
      ['Tax rate at the guided 28-30% instead of our ' + AS.taxRate[1] + '%', 'Medium', `At 30%, FY28E EPS would be ~₹${n1(F.pbt[1] * 0.7 / F.shares)} against ₹${n1(F.eps[1])}`],
      ['The peer set: on construction-sector multiples the rule gives a lower answer', 'n.a.', `Construction set ${pc1(subsets.cons)} against capital goods ${pc1(sector5)}: target ₹${n0(altTp.cons)} (SELL)`],
      ['Promoter pledge: a falling share price forces sales of pledged shares', 'Low-Medium', `${GV.pledge.pctOfEquity}% of equity is pledged (31-Mar-2026); a risk to the share price, not to earnings`],
      ['More capital outside the core: new overseas acquisitions, concessions or loans to group companies', 'Low-Medium', 'Brazil cost ₹515 cr and road loans ₹417 cr of impairment'],
      ['Overseas execution: West Asia conflict, currency moves in Africa and Latin America', 'Medium', '39% of the order book is outside India'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Order intake of ₹30,000 cr or more, with the Middle East oil & gas awards in it', 'Medium', 'Q2FY27 results (due by mid-November 2026); management said it may raise the guidance then'],
      ['EBITDA margin at 9% for two quarters', 'Medium', `Q1FY27 was ${n1(Q1.ebitdaMargin)}%; each 1pp adds ~₹${n1(eps1ppSep)} to EPS`],
      ['Water dues collected', 'Medium', `Net debt and working-capital days at September 2026 and March 2027`],
      ['Linjemontage raises money at a value above book', 'Low-Medium', `Our sum-of-the-parts row carries it at ₹${n0(X.SUBS.lmg)} cr (PL's 1.5x book); at ${peMult}x its profit it would be worth about ₹${n0(SOTP.lmgAtPe)} a share against ₹${n0(SOTP.lmgAtBook)}`],
      ['Pledge released; promoter-group balances repaid', 'Low', 'Shareholding pattern each quarter; related-party note in the next annual report'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Where the rating would change:** BUY below ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)} on today's numbers. The stock was at ₹1,074 as recently as late March 2026.`,
      `**The gap to the street is the multiple.** At the brokers' median ${stMult}x our EPS gives ₹${n0(tpAt(stMult))}. We do not use it: it sits at the upper quartile of what the market has paid over five years (${n1(OWN.p75)}x), and the DCF does not support it.`,
      `**Biggest swing factors:** margin (1pp = ~₹${n1(eps1ppSep)} of EPS), the multiple (each turn = ₹${n0(epsSep.base)} a share) and the peer set (₹${n0(altTp.cons)} to ₹${n0(V.tp)}). ₹100 cr of profit before tax is ~₹${n1(eps100)} of EPS.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order book, Jun-2026', v: `₹${n0(Q1.orderBook)} cr`, d: `${n1(Q1.orderBook / A26.rev)}x FY26 revenue; flat since Mar-2025` },
      { k: 'EBITDA margin, FY26 / Q1FY27', v: `${n1(FY26.ebitdaMargin)}% / ${n1(Q1.ebitdaMargin)}%`, d: '7.9-8.3% for five years' },
      { k: 'Net debt, Jun-2026', v: `₹${n0(Q1.netDebt)} cr`, d: `₹${n0(Q1.netDebtPrev)} cr a year earlier` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(sepNow)}x`, d: `five-year forward median ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['EPC', 'Engineering, procurement and construction: the contractor designs, buys for and builds a project, usually at a fixed price.'],
      ['T&D', 'Transmission and distribution: high-voltage lines, towers and substations that carry power from plants to users.'],
      ['B&F', 'Buildings and factories: Kalpataru\'s civil construction business, the former JMC Projects.'],
      ['765 kV / HVDC', 'The highest-voltage alternating-current lines used in India; high-voltage direct-current lines for very long distances.'],
      ['L1', 'Lowest bidder in a tender: the order is likely but not yet awarded.'],
      ['Order book / order intake', 'Value of signed orders not yet executed; value of new orders won in a period.'],
      ['Contract assets', 'Work done and counted as revenue but not yet billed, plus money held back by the client.'],
      ['Net working capital days', 'Receivables, contract assets and inventory less payables and advances, in days of revenue (company definition).'],
      ['Expected credit loss (ECL)', 'A provision for receivables that may not be collected.'],
      ['Jal Jeevan Mission', 'The government programme for piped water to rural homes; states pay the contractors.'],
      ['SPV', 'Special-purpose vehicle: a company set up to own one project, here toll-road concessions.'],
      ['Judicial reorganisation', 'Brazil\'s court-supervised restructuring process for a company that cannot pay its debts.'],
      ['QIP', 'Qualified institutional placement: new shares sold to institutions.'],
      ['Pledge', 'Shares given by an owner to a lender as security for a loan; the lender can sell them if the loan terms are breached.'],
      ['Standalone / consolidated', 'The parent company\'s own accounts; the parent plus all subsidiaries. This report uses consolidated unless it says otherwise.'],
      ['Sum of the parts (SOTP)', 'Valuing the core business and the subsidiaries separately and adding them up.'],
      ['Sector move', 'How far the peer group\'s P/E today stands from each peer\'s own five-year median; we apply the median move to Kalpataru\'s own multiple.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['P/E, EV/EBITDA, DCF', `Price ÷ EPS; enterprise value (market value plus net debt) ÷ EBITDA; discounted cash flow (here at ${n1(V.ke)}%).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY19': '+66%: revenue +24% and margin 12.3%, the peak.',
  'pat@FY21': 'Includes ₹218 cr of gains on selling transmission lines (in other income here).',
  'ebitdaMargin@FY22': '7.9% from 11.4%: commodity and freight costs on fixed-price orders.',
  'otherIncome@FY22': 'Includes ₹204 cr of gains on asset sales.',
  'pat@FY23': 'Falls again: finance costs +18% as rates and working capital rose; no asset-sale gains.',
  'sales@FY24': '+20%: T&D and water execution on a record order book.',
  'sales@FY26': '+22%: T&D +25%, buildings +19%, oil & gas +55%.',
  'interest@FY26': '−13%: QIP money (Dec-2024), better collections, sale of Vindhyachal Expressway.',
  'pat@FY26': '+77%: includes a net exceptional gain of ₹36.58 cr before tax.',
  'cfo@FY26': 'Record: net debt halved to ₹915 cr.',
  'pat@Q3FY26': 'Held back by a ₹29 cr labour-code provision and losses in Brazil.',
  'otherIncome@Q4FY26': 'Gain on sale of Vindhyachal Expressway ₹157 cr less Fasttel impairment ₹91 cr.',
  'sales@Q1FY27': '+4% reported; +9% without the road companies and Brazil.',
  'otherIncome@Q1FY27': '₹77 cr against ₹16 cr a year earlier; not explained by the company.',
  'opm@Q1FY27': '8.8%, the best of the last nine quarters.',
  'sales@FY27E': 'GAM: +10% against guidance of "at least 15%, annualised".',
  'ebitdaMargin@FY27E': 'GAM: 8.7% after 8.8% in Q1.',
  'interest@FY27E': 'GAM: about 1.2% of revenue, the company\'s guide.',
};

module.exports = { risks, glossary, statementNotes };
