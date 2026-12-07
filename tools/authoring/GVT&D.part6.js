// GE Vernova T&D report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./GVT&D.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, n0, n1, price, OWN, MULT, ALT, altTp, epsSep, rating, buyBelow, sellAbove, b, epsCagr, medTp, Q1 } = X;
const peMult = MULT.base;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a very good business at a price that assumes the best year lasts',
  blocks: [
    { callout: `**What you are buying:** a debt-free maker of high-voltage grid equipment and one of very few HVDC system builders in India, with ₹${n0(Q1.orderBook)} cr of orders in hand, a 27% FY26 EBITDA margin, 50%+ ROE and ~₹2,900 cr of cash, controlled (51%) by GE Vernova, which supplies its technology and much of its export work.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS for ~${Math.round(epsCagr)}% EPS growth a year from FY26's ₹${n1(A.eps[b])}. That needs the margin to stay near 27% (management guides mid-20s), base orders to recover, both HVDC projects to run to plan and the market to keep paying the post-2025 multiple. Our target of {{dcf.tp|inr}} (${peMult}x Sep-28E) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Barmer LOA at a value near PL\'s ~₹12,500 cr and a second HVDC win (Lakadia-Alephata)', 'Medium-high', 'POWERGRID award; order intake in Q2-Q3FY27'],
      ['Margin holds at 26-27% as exports and HV volume grow', 'Medium', 'Quarterly gross margin vs 41.3% in Q1FY27; export share of revenue'],
      ['Group export orders (₹1,300 cr US data centre; ₹3,000 cr project) revive', 'Low-medium', 'RPT approvals and bookings'],
      ['Surplus cash returned (higher payout or buy-back) rather than kept in the group cash pool', 'Low-medium', 'Board decisions; the cash-pool guarantee ending 31-Dec-2026'],
      ['A de-rating that brings the price near our base', 'n.a.', `We would turn positive below ₹${n0(buyBelow)} (BUY threshold on our target)`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Transformer and GIS pricing falls as Indian capacity grows and Chinese GIS makers enter', 'Medium', `Each point of margin ≈ ${n1(F.sales[1] / 100 * 0.745 / F.shares / F.eps[1] * 100)}% of FY28E EPS; the multiple would also fall`],
      ['Domestic TBCB ordering stays slow; base orders below ₹7,000 cr', 'Medium', 'FY29E revenue growth halves; the bear case ({{scen.bear.tp|inr}})'],
      ['HVDC execution slips (first Indian VSC; right of way; liquidated damages)', 'Low-medium', 'Revenue shifts right; margin risk on fixed-price work'],
      ['Parent reallocates exports or raises group charges; cash stays in the cash pool', 'Low-medium', 'Lower export margin; minority value leakage'],
      ['Further promoter selling (the group holds exactly 51%)', 'Low', 'Overhang; a sale below 51% would end majority control'],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** SELL at ₹${n0(price)}. We like the business: the turnaround is genuine, the customer mix is the cleanest it has been, and HVDC gives visibility to FY31. But at ${n1(price / F.eps[1])}x our FY28E EPS the stock prices the best year in its history as the new normal while management itself guides the margin lower. The rule gives ${peMult}x (median ${n1(OWN.med)}x since the break, less the sector move); only the post-Apr-2025 window (${ALT.w25}x, ₹${n0(altTp.w25)}) or the last 12 months (₹${n0(altTp.r12)}) reach today's price, and the street's ₹${n0(medTp)} median needs both higher EPS and ~60x. We would buy below ₹${n0(buyBelow)} and stay negative above ₹${n0(sellAbove)}.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['T&D', 'Transmission and distribution: the grid that carries power from plants to users.'],
      ['HVDC', 'High-voltage direct current: long-distance links that convert AC to DC and back at converter stations; efficient over 800+ km.'],
      ['LCC / VSC', 'Two HVDC technologies: line-commutated converters (thyristor valves, very large ratings) and voltage-sourced converters (transistor-based, more flexible, newer in India).'],
      ['FACTS / STATCOM', 'Equipment that stabilises grid voltage, increasingly needed as wind and solar grow.'],
      ['GIS / AIS', 'Gas-insulated (compact, sealed) and air-insulated switchgear that switch and protect grid circuits.'],
      ['kV', 'Kilovolts; 765 kV and 1,200 kV are India\'s highest AC transmission voltages.'],
      ['TBCB', 'Tariff-based competitive bidding: developers bid to build and own transmission lines, then order equipment.'],
      ['L1 / LOA', 'Lowest bidder in a tender / letter of award, the formal award that usually becomes the order.'],
      ['OFS', 'Offer for sale: a promoter selling shares to investors through the stock exchange.'],
      ['RPT', 'Related-party transaction: here, orders from or purchases with GE Vernova group companies, which need shareholder approval above a size limit.'],
      ['Cash pool', 'A group treasury arrangement in which the company lends surplus cash daily to a GE Vernova entity.'],
      ['Base orders', 'Management\'s term for orders excluding HVDC and large one-off export orders.'],
      ['Forward P/E', 'Share price ÷ the next full fiscal year\'s EPS.'],
      ['Sep-28E EPS', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation (Screener basis, excluding other income).'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
      ['Sector move', 'How far the peer set\'s P/E at the as-of date sits above or below its own median over the window.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY17': 'Loss ₹87 cr; EBITDA margin 1.4%.',
  'sales@FY20': '-25% to ₹3,159 cr; EBITDA turned negative.',
  'pat@FY20': 'Loss ₹303 cr: negative EBITDA (−₹195 cr) on legacy contracts.',
  'otherIncome@FY22': 'Includes a ₹110 cr exceptional gain.',
  'pat@FY22': 'Loss ₹50 cr even after the ₹110 cr exceptional gain (−₹159 cr before it).',
  'pat@FY23': 'Loss ₹1 cr: the bottom; EBITDA margin 4%.',
  'ebitdaMargin@FY24': '10%: legacy contracts largely run off; private and central customers.',
  'ebitdaMargin@FY25': '19%: exports, better-priced orders and operating leverage.',
  'sales@FY26': '+45%: execution of the FY25 order book; exports 33% of revenue.',
  'ebitdaMargin@FY26': '27.5% (company 27.1%) despite a ₹50 cr Q4 FX mark-to-market loss.',
  'otherIncome@FY26': '₹91 cr of other income less the ₹64 cr labour-code exceptional charge.',
  'cfo@FY26': '₹1,710 cr, 139% of profit: customer advances on the HVDC order.',
  'otherIncome@Q3FY26': 'Includes the ₹69 cr labour-code charge (exceptional).',
  'opm@Q1FY26': '29%: a high-margin export order in execution.',
  'opm@Q1FY27': '25.1%: gross margin 41.3% (lower exports, commodity costs, lower-margin HV ramp-up).',
  'sales@Q1FY27': '+38% on execution of the backlog; orders −30%.',
};

module.exports = { risks, glossary, statementNotes };
