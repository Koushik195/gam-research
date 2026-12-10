// Kaynes Technology report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./KAYNES.ctx');
const { F, AS, n0, n1, price, MULT, OWN, rating, buyBelow, sellAbove, medTp, epsSep, sector, pc1, tpAt } = X;
const keep = 1 - AS.taxRate[1] / 100; // share of PBT kept after tax (FY28E)
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * keep / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good core business at a fair price, if the cash comes back; ${rating}`,
  blocks: [
    { callout: '**What you are buying:** one of India\'s few listed EMS companies with a durable ~15-16% margin, built on qualified industrial, railway, defence, aerospace and EV programmes, a ₹8,900 cr order book, a North American foothold (August Electronics) and two subsidised plants (OSAT at Sanand, bare PCB at Chennai) that start earning from H2FY27. You are also buying a smart-meter business that has turned ₹971 cr of revenue into ₹1,300 cr of receivables, a year of missed guidance, disclosure errors that a broker had to find, four years of weak cash flow, and earnings that fall in FY27E before they recover.' },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS on ${X.ASOF_TXT}, after a fall of about half from October 2025. Since listing the stock has traded at a median ${n1(OWN.med)}x one-year-forward EPS, and its EMS and appliance peers have moved ${pc1(sector)} against their own medians over the same window. The house rule gives ${MULT.base}x Sep-28E EPS of ₹${epsSep.base.toFixed(2)}: {{dcf.tp|inr}}, close to the street's median target (₹${n0(medTp)}) even though our EPS is well below the street's.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Metering receivables collected or sold', 'Medium', 'Receivables below ₹1,000 cr by Mar-2027; a buyer or partner for the service arm (by Feb-2027)'],
      ['OSAT and PCB on time with external customers', 'Medium', 'Q3FY27 revenue; the global EV PCB contract; OSAT customer qualifications (AOS, Infineon, L&T Semiconductor)'],
      ['Margin holds above 15.5% through the component cycle', 'Medium', `Each 0.5pp of EBITDA margin in FY28-29E is worth ~₹${n0(tpPerPp(0.5))} a share at ${MULT.base}x`],
      ['A clean first audit by Walker Chandiok', 'Medium-high', 'H1FY27 limited review and FY27 accounts; no further disclosure corrections'],
      ['Operating cash flow positive in FY27 as promised', 'Low-medium', 'H1FY27 cash-flow statement'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Further disclosure or accounting problems', 'Medium', 'The market would likely apply a lasting governance discount; our multiple assumes it does not'],
      ['Metering receivables need provisions', 'Medium', 'State discoms pay late; a 10% write-down of ₹1,311 cr is ~₹131 cr (~₹20 a share), and the cash may never come back in full'],
      ['Component shortages and inflation', 'High (near term)', 'Volumes delayed, margins diluted by lagged pass-through; inventory and debt rise'],
      ['OSAT/PCB slip again or run at a loss for longer', 'Medium', 'Depreciation and interest without revenue; possible need for more equity'],
      ['Customer concentration in EV', 'Medium', 'One EV two-wheeler client cut orders ~90% in FY26'],
      ['Equity dilution', 'Medium', 'Three raises since 2022; capex commitments ₹810 cr and corporate guarantees ₹2,390 cr at Mar-2026'],
    ], source: 'GAM Research; AR FY26 note 29; Q4FY26 and Q1FY27 calls' } },
    { callout: `**How we would act:** ${rating} at ₹${n0(price)} with a {{dcf.tp|inr}} target, because that is what the house rule gives and we accept it, but as a position sized for its risks. The rule assumes the market will again pay Kaynes its since-listing multiple on our (lower than street) earnings; if the de-rating proves permanent, the street's 40-45x on our EPS gives only ₹${n0(tpAt(40))}-${n0(tpAt(45))}. We would cut to HOLD above ~₹${n0(buyBelow)} and to SELL above ~₹${n0(sellAbove)}, and revisit at once if metering cash or the first Walker Chandiok review disappoints.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Glossary', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['EMS / ESDM', 'Electronics manufacturing services / electronics system design and manufacturing: making electronic boards and products for other companies'],
      ['PCB / PCBA', 'Printed circuit board (the bare board) / printed circuit board assembly (the board with components mounted)'],
      ['Box build', 'Assembling a complete product (board, housing, wiring, testing), not just the board'],
      ['OSAT / ATMP', 'Outsourced semiconductor assembly and test / assembly, testing, marking and packaging: putting a silicon chip into a package and testing it'],
      ['ISM / ECMS', 'India Semiconductor Mission (capital support for chip plants, incl. 50% for OSAT) / Electronics Components Manufacturing Scheme (support for PCBs and other components)'],
      ['AMISP / RDSS', 'Advanced Metering Infrastructure Service Provider: a contractor that installs and runs smart meters for a utility and is paid over time / Revamped Distribution Sector Scheme, the government programme that funds it'],
      ['Kavach', 'Indian Railways\' automatic train-protection system'],
      ['NWC days', 'Net working capital (inventory plus receivables less payables) expressed in days of sales'],
      ['Bills discounted', 'Customer invoices sold to a bank for early cash; the company may remain liable if the customer does not pay'],
      ['QIP', 'Qualified institutions placement: a sale of new shares to institutional investors'],
      ['Purchase-price allocation', 'Splitting the price paid for a company between its assets, identified intangibles (such as customer contracts) and goodwill'],
      ['Forward P/E', 'Share price ÷ next full fiscal year\'s EPS'],
      ['Sep-28E', 'The 12 months to September 2028: half FY28E plus half FY29E'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation; here operating profit excluding other income'],
      ['DCF / FCFF', 'Discounted cash flow; free cash flow to the firm'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY23': '+59%: first year after the IPO.',
  'sales@FY25': '+51%: Iskraemeco (smart meters) consolidated from 30-Sep-2024, ~₹533 cr in H2.',
  'otherIncome@FY24': '₹56 cr: interest on the Dec-2023 QIP cash.',
  'cfo@FY25': '−₹82 cr: receivables and inventory up with metering.',
  'sales@FY26': '+33%: metering ₹971 cr; guidance was ~₹4,500 cr.',
  'dep@FY26': '₹107 cr: incl. ₹32 cr annual amortisation of acquired order books in Q4.',
  'otherIncome@FY26': '₹157 cr: ₹100 cr bank interest on the Jun-2025 QIP cash.',
  'cfo@FY26': '−₹600 cr: metering receivables ₹1,365 cr.',
  'capex@FY26': '₹1,240 cr: OSAT ₹473 cr, PCB ₹324 cr, EMS and acquisitions.',
  'eps@FY27E': 'Falls: other income down, depreciation and tax up.',
  'sales@FY27E': 'Metering −12%; OSAT/PCB ₹200 cr (our assumption).',
  'capex@FY27E': 'Incl. ₹428 cr of capital advances capitalised; net of subsidy receipts.',
  'sales@Q4FY26': 'Metering ₹381 cr; two government projects delayed.',
  'dep@Q4FY26': '₹54 cr: annual amortisation catch-up.',
  'sales@Q1FY27': 'Core EMS ₹742 cr; metering ₹204 cr (−12%).',
  'pat@Q1FY27': '₹56 cr (−24%): depreciation, interest, tax 36%.',
  'sales@Q2FY26': 'As reported in Feb-2026 (₹906 cr).',
};

module.exports = { risks, glossary, statementNotes };
