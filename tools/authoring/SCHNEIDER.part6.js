// Schneider Electric Infrastructure report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./SCHNEIDER.ctx');
const { ruleText } = require('../../src/ratings');
const { F, A, n0, n1, price, OWN, MULT, ALT, altTp, rating, buyBelow, sellAbove, b, epsCagr, medTp, Q1, gsEps28 } = X;
const peMult = MULT.base;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good order story at a price that already pays for the margin recovery',
  blocks: [
    { callout: `**What you are buying:** a mid-sized maker of medium-voltage switchgear, RMUs, breakers, transformers and grid software, 75% owned by Schneider Electric, with record orders (₹${n0(Q1.orders)} cr in Q1FY27, backlog ~₹${n0(Q1.orderBook)} cr), a ₹477 cr capacity programme and exposure to data centres and semiconductors, but an EBITDA margin that fell to 5% in Q1FY27, ~7% of revenue paid to the parent and no dividend history.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS for ~${Math.round(epsCagr)}% EPS growth a year from FY26's ₹${n1(A.eps[b])}. Our target of {{dcf.tp|inr}} (${peMult}x Sep-28E) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Margin back above 12% in Q2-Q3FY27 as legacy orders run off and price increases stick', 'Medium', 'Quarterly gross margin vs ~36% in Q1FY27'],
      ['Price-variation clauses spread beyond 20-25% of contracts', 'Low-medium', 'Management disclosure; margin stability when metals move'],
      ['Data-centre and semiconductor orders convert to revenue; exports ramp up from Kolkata', 'Medium', 'Revenue growth vs orders; export share above 12%'],
      ['A first dividend or lower group charges', 'Low', 'Board decisions; note 27 of the FY27 accounts'],
      ['A fall in the price', 'n.a.', `We would turn positive below ₹${n0(buyBelow)} (BUY threshold on our target)`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Copper and aluminium keep rising; utility tenders stay fixed-price', 'Medium', `Each point of EBITDA margin ≈ ${n1(F.sales[1] / 100 * 0.735 / F.shares / F.eps[1] * 100)}% of FY28E EPS`],
      ['Revenue keeps lagging orders (customer deferrals, longer project scope)', 'Medium', 'Operating deleverage; the bear case ({{scen.bear.tp|inr}})'],
      ['Larger rivals (Hitachi Energy, GE Vernova T&D, ABB, Siemens, CG Power) price aggressively in MV', 'Medium', 'Margin capped near FY26 levels'],
      ['The multiple normalises toward its pre-2024 level', 'Medium', `The since-2021 median gives ₹${n0(altTp.since21)}`],
      ['Group charges rise faster than revenue; group loans repriced', 'Low-medium', 'Minority value leakage'],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** HOLD at ₹${n0(price)}, with a bias to sell into strength. The demand case is real and the order book is the best the company has had. But the stock trades at ${n1(price / F.eps[1])}x our FY28E EPS after a quarter with a 5% margin, its DCF value is a fraction of the price, and the only broker targets above it (₹${n0(medTp)} median) need EPS several times higher (Goldman's implies ~₹${n0(gsEps28)} for FY28E). The rule gives ${peMult}x (median ${n1(OWN.med)}x since the break, adjusted for the sector move) and a modest upside; on the pre-break history (${ALT.since21}x) the stock would be worth ₹${n0(altTp.since21)}. We would sell above ₹${n0(sellAbove)} (SELL threshold on our target) and want proof of the margin recovery in Q2-Q3FY27 before turning positive.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Medium voltage (MV)', 'Roughly 1-36 kV: the part of the grid that feeds factories, buildings, data centres and local substations.'],
      ['Switchgear / AIS / GIS', 'Equipment that switches and protects circuits; air-insulated (larger, cheaper) or gas-insulated (compact, sealed).'],
      ['RMU', 'Ring main unit: compact switchgear used in urban distribution networks.'],
      ['Vacuum interrupter / VCB', 'The core of a vacuum circuit breaker (VCB), which breaks the current inside a vacuum.'],
      ['SCADA / EcoStruxure', 'Software that monitors and controls a grid; EcoStruxure is Schneider\'s platform.'],
      ['RDSS', 'Revamped Distribution Sector Scheme: a ₹3 lakh crore government scheme to cut distribution losses and modernise distribution networks.'],
      ['Price-variation clause (PVC)', 'A contract term that passes changes in metal costs on to the customer.'],
      ['L1', 'The lowest bidder in a tender, usually the winner.'],
      ['Backlog / book-to-bill', 'Orders not yet executed / orders booked ÷ revenue in a period.'],
      ['ICD', 'Inter-corporate deposit: here, a loan from a Schneider group company.'],
      ['Group charges', 'Trademark fees, data-management, management-support and shared-service charges paid to Schneider group companies.'],
      ['Forward P/E', 'Share price ÷ the next full fiscal year\'s EPS.'],
      ['Sep-28E EPS', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation (Screener basis, excluding other income).'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
      ['Sector move', 'How far the peer set\'s P/E at the as-of date sits above or below its own median over the window.'],
      ['Turnaround rule', 'House rule (GAM Research, 2026): when earnings break out of losses inside the window, the own-multiple window starts at the break.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY17': 'Loss ₹176 cr; EBITDA −₹126 cr.',
  'pat@FY21': 'Loss ₹1 cr: the last loss year.',
  'pat@FY23': '₹124 cr: the break out of losses; margin 9.5%.',
  'ebitdaMargin@FY25': '14.5%: the best year (gross margin 39.1%).',
  'otherIncome@FY25': 'Includes a ₹17.7 cr reversal of interest on tax litigation (exceptional).',
  'pat@FY26': '−21%: commodity costs on fixed-price orders; ₹14.2 cr labour-code charge.',
  'otherIncome@FY26': '₹18 cr of other income less the ₹14.2 cr labour-code exceptional charge.',
  'cfo@FY26': '₹224 cr: receivables and inventory up ~22-24% on revenue +10%.',
  'capex@FY26': '₹104 cr: Kolkata breakers and vacuum interrupters, Vadodara panels.',
  'otherIncome@Q3FY26': 'Includes the ₹24.6 cr draft labour-code charge (exceptional).',
  'otherIncome@Q4FY26': 'Includes a ₹10.4 cr write-back of the labour-code charge.',
  'opm@Q4FY26': '7.6%: gross margin 36.6%; deliveries deferred.',
  'opm@Q1FY27': '5.2%: legacy fixed-price orders, metals, rupee, April cost increases.',
  'sales@Q3FY26': 'First ₹1,000 cr quarter.',
};

module.exports = { risks, glossary, statementNotes };
