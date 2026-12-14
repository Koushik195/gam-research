// Transformers & Rectifiers report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./TARIL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, n0, n1, price, OWN, OWN23, MULT, ALT, altTp, epsSep, rating, buyBelow, sellAbove, b, epsCagr, medTp, Q1, tpAt, pc } = X;
const peMult = MULT.base;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: strong demand, weak execution, cash and governance; at this price, wait for proof',
  blocks: [
    { callout: `**What you are buying:** one of 8-10 Indian makers qualified for extra-high-voltage transformers, with a record ₹${n0(Q1.orderBook)} cr order book (2.6x revenue), capacity that is being roughly doubled, a backward-integration programme that should lower costs from FY28, and EPS of ₹${A.eps[b].toFixed(2)} (FY26) against never more than ₹1.6 before the cycle. Also: a founder family that has missed its own guidance, working capital that absorbed all the profit in FY26, rising debt, a World Bank sanctions case that is still open, and no pricing power.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS for ~${Math.round(epsCagr)}% EPS growth a year from FY26. That FY28E multiple is the same as the stock's own ${n1(OWN.med)}x median since Apr-2021, and well below the ${n1(OWN23.med)}x median since Apr-2023. Our target of {{dcf.tp|inr}} (${peMult}x Sep-28E) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Changodar back to 60-65% and Moraiya to 80%; revenue growth near the +25% guidance from Q3FY27', 'Medium', 'Quarterly revenue and utilisation (Q2FY27 results due by mid-November 2026)'],
      ['Working capital falls toward 120-130 days; operating cash turns positive', 'Low-medium', 'Half-year balance sheet (Sep-2026); receivables and borrowings'],
      ['Backward-integration plants on time, margin above 17% in FY28', 'Medium', 'Commissioning dates; consolidated gross margin'],
      ['More large POWERGRID / state orders and US exports from the ₹23,000 cr pipeline', 'Medium-high', 'Quarterly order inflow'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Another guidance miss or plant delay', 'Medium', `Each 5 points of FY28E revenue growth ≈ ${n1(F.sales[1] * 0.05 * F.ebitdaMargin[1] / 100 * 0.72 / F.shares / F.eps[1] * 100)}% of FY28E EPS; at our ${peMult}x each 10% off EPS is ~₹${n0(V.tp * 0.1)} a share`],
      ['Transformer pricing falls as industry capacity arrives (Hitachi, Siemens Energy, Voltamp, Shilchar, new entrants)', 'Medium', `Each point of margin ≈ ${n1(F.sales[1] / 100 * 0.72 / F.shares / F.eps[1] * 100)}% of FY28E EPS; the bear case ({{scen.bear.tp|inr}})`],
      ['Copper and CRGO costs (DGTR anti-dumping on CRGO) on fixed-price orders; inventory losses', 'Medium', 'Margin and working capital'],
      ['Working capital keeps rising; more debt or another equity raise', 'Medium', 'Interest cost, dilution; our DCF already shows the cash gap'],
      ['World Bank case ends in a final debarment (and other development banks follow)', 'Medium', 'Exports and reputation; small direct revenue, but a lower multiple'],
      ['Other governance: pledged promoter shares, unclear pay disclosure, management churn, related-party subsidiaries', 'Low-medium', 'Forced selling in a crisis; minority value leakage'],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** ${rating} at ₹${n0(price)}. The demand case is the strongest in this company's history and the stock has already lost more than half its value, but the price is about where its own five-year multiple says it should be. This is a close call, and it turns on one choice: which years of history to use. The whole period since Apr-2021 gives ${peMult}x and {{dcf.tp|inr}}; the period since the Apr-2023 step-up gives ${ALT.w23}x and ₹${n0(altTp.w23)}, which would be a BUY. Three of the four brokers are closer to the first view. We would want Q2-Q3FY27 revenue growth above 20%, operating cash turning positive and the World Bank case closed before paying the higher multiple. On today's numbers the rating changes to BUY below ~₹${n0(buyBelow)} and to SELL above ~₹${n0(sellAbove)}.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Transformer', 'Equipment that steps electrical voltage up or down; power transformers sit on the grid and at power plants, distribution transformers near users.'],
      ['Reactor', 'Equipment that absorbs surplus reactive power on long high-voltage lines, keeping voltage stable.'],
      ['MVA', 'Megavolt-ampere, the unit of transformer capacity; TARIL measures factory capacity in MVA a year.'],
      ['kV / EHV / UHV', 'Kilovolts; extra-high voltage (220-765 kV) and ultra-high voltage (1,200 kV), where few makers are qualified.'],
      ['Furnace / rectifier transformer', 'Specialised transformers for electric-arc steel furnaces and for converting AC to DC in smelting and electrolysis.'],
      ['CRGO', 'Cold-rolled grain-oriented electrical steel, used in transformer cores; scarce and mostly imported.'],
      ['CTC', 'Continuously transposed copper conductor, used in large transformer windings.'],
      ['RIP bushing', 'Resin-impregnated-paper bushing: the insulated connector that takes a high-voltage line into the transformer.'],
      ['Backward integration', 'Making inputs (CRGO processing, copper conductor, insulation, bushings, tanks) in-house instead of buying them.'],
      ['L1', 'The lowest bidder in a tender; Indian utility tenders are awarded to L1.'],
      ['Order book', 'Orders received but not yet delivered and billed (unexecuted order book).'],
      ['QIP', 'Qualified institutions placement: a sale of new shares to institutional investors.'],
      ['Working capital / cash conversion cycle', 'Money tied up in inventory and receivables less what is owed to suppliers; the cycle counts it in days of revenue.'],
      ['Forward P/E', 'Share price ÷ the next full fiscal year\'s EPS.'],
      ['Sep-28E EPS', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation (Screener basis, excluding other income; the company\'s own figure includes it).'],
      ['Sector move', 'How far the peer set\'s P/E at the as-of date sits above or below its own median over the window.'],
      ['Turnaround / regime-break rules', 'GAM Research house rules. If EPS jumps from a loss or near zero, the own-multiple window starts at the jump (not the case here). If a stock re-rates from a low but normal base, we keep the full window and show the later one as a flagged sensitivity.'],
      ['Vendor (supplier) financing', 'A bank or platform pays the suppliers early and the company repays the bank later; it is debt, not a trade payable.'],
      ['Debarment', 'A ban on taking contracts funded by a lender such as the World Bank, usually for a set number of years.'],
      ['Pledged shares', 'Shares given to a lender as security; the lender can sell them if the loan is not repaid.'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY20': 'Rs0.5 cr to owners: EBITDA margin 7%, interest Rs46 cr ate almost all operating profit.',
  'ebitdaMargin@FY17': '10.6%: material cost 74% and other expenses 12% of revenue, against 70% and 20% in FY16.',
  'pat@FY17': 'Rs23 cr after an Rs8 cr loss: revenue +25% and the margin recovered to 10.6%, while interest cost rose only from Rs38 cr to Rs42 cr.',
  'pat@FY18': 'Rs5 cr: revenue fell 13%, the margin slipped to 9.1% and interest took Rs44 cr of Rs65 cr of EBITDA.',
  'pat@FY21': 'Rs7 cr, from almost nothing: the margin rose from 7.3% to 9.3% with interest flat at Rs46 cr.',
  'pat@FY22': 'Rs14 cr: revenue +56% and lower interest (Rs44 cr) outweighed a thinner margin (6.4%).',
  'sales@FY22': '+56%: post-Covid recovery; margin only 6% on copper and steel inflation.',
  'pat@FY23': 'Rs41 cr: margin 8.7%; ROE ~11%.',
  'sales@FY24': '-7%: revenue dipped while the order book rose to Rs2,582 cr.',
  'sales@FY25': '+56%: execution of an order book of 2x revenue; break-out year.',
  'ebitdaMargin@FY25': '16.2%: shortage pricing and subsidiaries supplying inputs.',
  'pat@FY25': 'Rs214 cr to owners (Rs44 cr in FY24); EPS Rs7.14 after the 1:1 bonus and the QIP.',
  'cfo@FY26': '-Rs105 cr: receivables absorbed Rs280 cr, inventory Rs175 cr and payables Rs109 cr (cash-flow statement).',
  'otherIncome@FY26': 'Rs61 cr incl. Rs24.7 cr provisions written back and Rs7.1 cr sundry balances written back.',
  'ebitdaMargin@FY26': '15.3%: copper inflation; Q4 ESOP and MD-commission provisions.',
  'sales@Q2FY25': '+80% on a weak base (Rs257 cr): the larger order book (Rs2,582 cr at Mar-2024) being executed.',
  'sales@Q3FY25': '+51%: the same order-book execution; FY25 revenue rose 56%.',
  'sales@Q1FY26': '+64% on a low base (Rs322 cr, the smallest quarter of FY25); order book Rs5,132 cr at Mar-2025.',
  'opm@Q2FY26': '11%: weak quarter; revenue flat YoY.',
  'opm@Q4FY26': '15%: employee cost Rs38 cr (ESOP, MD commission).',
  'sales@Q1FY27': '+8%: Changodar at 27% utilisation during its expansion.',
};

module.exports = { risks, glossary, statementNotes: Object.fromEntries(Object.entries(statementNotes).map(([key, v]) => [key, X.rup(v)])) };
