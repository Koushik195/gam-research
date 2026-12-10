// Data Patterns report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./DATAPATTNS.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, V, A, n0, n1, pc, price, OWN, MULT, ALT, altTp, epsSep, rating, buyBelow, sellAbove, b, epsCagr, stMult, stEps28, tpAt, trailPe } = X;
const peMult = MULT.base, Q1 = C.q1fy27, F26 = C.fy26;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a business worth owning at the right price, and this is not it',
  blocks: [
    { callout: `**What you are buying:** one of the few Indian private companies that can design a complete radar or EW system, with ~40% EBITDA margins, no debt, ₹${n0(F26.cashDepositsInvestments)} cr of cash and investments, qualified positions on BrahMos, LCA and DRDO programmes, and a pipeline (jammer pods, seekers, air-defence radars, counter-drone, exports) that could multiply revenue if it converts.` },
    { callout: `**What you are paying:** ${n1(trailPe)}x trailing and ${n1(price / F.eps[1])}x our FY28E EPS, for ~${Math.round(epsCagr)}% EPS growth a year, a firm order book of about one year's revenue and five years of weak cash conversion. On the house method (own forward median since Apr-2022 × the sector move) the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. The price needs either the street's earnings and a ~60x multiple, or production contracts that are not yet signed.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Low-Medium', 'Share price (₹4,287 on 30-Sep-2026; intraday 52-week range ₹2,131-4,956 per ICICI Direct, Aug-2026)'],
      [`The ₹${n0(Q1.negotiated)} cr of negotiated orders signed and the firm book above ₹2,500 cr`, 'Medium', 'Company order announcements; Q2FY27 presentation'],
      ['A production contract for the Su-30 jammer pod or BrahMos seekers', 'Medium (FY27-28)', 'Flight trials from Dec-2026; seeker qualification'],
      ['Cash conversion above 70% of profit for a full year', 'Low-Medium', 'H1FY27 cash flow and receivable days'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Negotiated orders slip again (the main programme is already 1.5 years late)', 'Medium', 'FY27 revenue below guidance; FY28 growth at risk'],
      ['Margin normalises to the low 30s as staff costs and production mix rise', 'Medium', 'Each 1pp of FY28E margin is ~₹{{F.sales.1|num}} cr × 1% × 74.5% ≈ 3% of EPS'],
      ['De-rating of defence stocks toward FY23 levels (~36x forward)', 'Low-Medium', `At the bear multiple (${MULT.bear}x) on our base EPS the stock would be worth ~₹${n0(tpAt(MULT.bear))}`],
      ['Development programmes fail trials or are won by competitors (DRDO dual sourcing)', 'Medium', 'Capitalised development (₹132 cr of intangibles) written off; growth options lost'],
      ['Key-person risk around the founder-CMD', 'Low', 'Technology direction and customer relationships'],
      ['Receivables: a long-overdue government or PSU balance needs a provision', 'Low', '₹728 cr of receivables at Mar-26; first ~₹2 cr provision in Q1FY27'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** and stay sellers above ~₹${n0(sellAbove)} on today's numbers, or sooner if signed orders lift our EPS toward the street's (the street's ${stMult}x on its ₹${n1(stEps28)} FY28E EPS is ~₹${n0(tpAt(stMult, stEps28))}).`,
      `**Biggest swing factor:** earnings, then the multiple. Each ₹5 of Sep-28E EPS (₹${n1(epsSep.base)} in our base) is ~₹${n0(Math.round(5 * peMult / 5) * 5)} a share at ${peMult}x; each 5x of multiple is ~₹${n0(Math.round(5 * epsSep.base / 5) * 5)}. Bull {{scen.bull.tp|inr}} needs both the orders and a ${MULT.bull}x multiple.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Firm order book, 30-Jun-2026', v: `₹${n0(Q1.orderBookEnd)} cr`, d: `~1.0x FY26 revenue; ₹${n0(Q1.negotiated)} cr more negotiated` },
      { k: 'EBITDA margin, FY26', v: `${n1(A.ebitdaMargin[b])}%`, d: 'Q1FY27: 27%; guidance 35-40%' },
      { k: 'Cash from operations ÷ profit, FY22-26', v: `${Math.round(A.cfo.slice(-5).reduce((s, x) => s + x, 0) / A.pat.slice(-5).reduce((s, x) => s + x, 0) * 100)}%`, d: 'receivables ~290 days' },
      { k: 'Price ÷ our FY28E EPS', v: `${n1(price / F.eps[1])}x`, d: `median since Apr-2022: ${n1(OWN.med)}x (forward)` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['MoD, DRDO, DPSU, IMD, ISRO', 'Ministry of Defence; Defence Research and Development Organisation (designs systems and hires partners to develop them); defence public-sector undertakings (BEL, HAL, BDL); India Meteorological Department; Indian Space Research Organisation.'],
      ['BrahMos', 'Indo-Russian supersonic cruise missile; Data Patterns supplies fire-control and checkout electronics and has developed a seeker.'],
      ['EW, ELINT, COMINT, RWR', 'Electronic warfare (detecting and jamming enemy signals); electronic intelligence (radar signals) and communication intelligence; radar-warning receiver.'],
      ['Jammer pod', 'A pod carried under a fighter that jams enemy radars to protect the aircraft (self-protection).'],
      ['Seeker', 'The sensor in a missile\'s nose that finds and tracks the target in the final phase.'],
      ['ATE', 'Automatic test equipment used to test and qualify electronic systems.'],
      ['AMC', 'Annual maintenance contract: multi-year service revenue billed as the service is delivered.'],
      ['Development / production order', 'A contract to design and qualify a new system (paid for engineering) vs a contract to build qualified systems in quantity.'],
      ['DcPP', 'Development-cum-production partner chosen by DRDO to develop and then produce a system.'],
      ['Negotiated orders', 'Orders where price and terms are agreed but the contract is not yet signed; not in the firm order book.'],
      ['QIP', 'Qualified institutional placement: a share sale to institutions (Data Patterns, Mar-2023, ₹500 cr).'],
      ['Capitalised development', 'Development cost recorded as an intangible asset and amortised later, instead of being expensed when incurred.'],
      ['Margin money', 'Bank deposits held under lien as security for bank guarantees given to customers.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Regime break', 'A lasting change in how the market values a stock (here the 2023 re-rating); the house method keeps the full window and shows the post-break window separately.'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value less net cash) ÷ EBITDA.'],
      ['DCF', `Discounted cash flow valuation: future free cash flows discounted at the cost of equity (here ${n1(V.ke)}%).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY19': '+131%: revenue above ₹100 cr for the first time.',
  'ebitdaMargin@FY21': '41%: staff cost down to 22% of revenue with scale.',
  'pat@FY22': '+68%: margin 45% and lower interest after the IPO.',
  'ebitdaMargin@FY23': '38%: material cost up to 38% of revenue on production mix.',
  'cfo@FY23': '−₹17 cr: receivables doubled to ₹382 cr; QIP of ₹500 cr in March.',
  'otherIncome@FY24': '₹46 cr: treasury income on the QIP cash.',
  'cfo@FY25': '−₹90 cr: receivables +₹197 cr; Q4 was 55% of revenue.',
  'capex@FY25': '₹106 cr incl. ₹71.6 cr of capitalised development (AR).',
  'sales@FY26': '+31%: Q2 large strategic radar delivery (22% margin) and Q4 ₹345 cr.',
  'pat@FY26': '+22%: other income fell to ₹28 cr (FV loss on funds).',
  'sales@Q1FY27': '+17%: customer inspections delayed deliveries.',
  'opm@Q1FY27': '27%: staff cost 37% of a small quarter; one-off repairs.',
  'sales@FY27E': 'GAM: +20%, bottom of the 20-25% guidance.',
  'ebitdaMargin@FY27E': 'GAM: 37% vs 35-40% guided.',
  'capex@FY27E': 'GAM: ₹150-200 cr guided over two years.',
};

module.exports = { risks, glossary, statementNotes };
