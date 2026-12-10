// Syrma SGS report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./SYRMA.ctx');
const { F, AS, n0, n1, price, MULT, OWN, OWN12, ALT, rating, buyBelow, sellAbove, medTp, epsSep, sector, pc1, tpAt } = X;
const keep = 1 - AS.taxRate[1] / 100; // share of PBT kept after tax and minorities (FY28E)
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * keep / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a better business than two years ago, at a price that already assumes it; ${rating}`,
  blocks: [
    { callout: '**What you are buying:** one of India\'s most diversified listed EMS companies, with no end-market above 30% of revenue, a quarter of sales exported, a growing own-design business, new legs in defence (Elcome) and MedTech, and a PCB plant starting in April 2027. Management has beaten its own guidance for a year and turned cash flow positive. You are also buying a thin-margin business (~10-11% operating margin) whose percentage margin falls when components get dearer, an increasing share of profit that belongs to minority partners, and a capital-heavy PCB project that will dilute returns before it helps them.' },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS on ${X.ASOF_TXT}, after a ~20% rise in September. Since listing the stock has traded at a median ${n1(OWN.med)}x one-year-forward EPS (${n1(OWN12.med)}x over the last 12 months), and the appliance and EMS peers it is compared with have de-rated by ${pc1(sector)} over the same window. The house rule gives ${MULT.base}x Sep-28E EPS of ₹${epsSep.base.toFixed(2)}: {{dcf.tp|inr}}. Even the street's median target (₹${n0(medTp)}) is below the share price.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Growth well above 35% lasts into FY28', 'Medium', 'H2FY27 revenue; series production for the global auto and industrial clients onboarded in FY25-26'],
      ['Margin back to 11.5-12% with a richer mix', 'Medium', `Exports, ODM, Elcome; each 0.5pp of EBITDA margin in FY28-29E is worth ~₹${n0(tpPerPp(0.5))} a share at ${MULT.base}x`],
      ['PCB plant fills quickly and subsidies arrive on time', 'Medium', 'Customer approvals after power-on in Jan-Mar 2027; ECMS claims'],
      ['Working capital and cash flow hold', 'Medium', 'Inventory released by end-CY26 as management expects; NWC back near 63 days'],
      ['A lower price', '–', `Below ~₹${n0(sellAbove)} the rule no longer gives SELL; below ~₹${n0(buyBelow)} it gives BUY`],
      ['The market keeps paying the street\'s 45-52x', 'Medium', `On our EPS that is ₹${n0(tpAt(45))}-${n0(tpAt(52))}`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Component shortages and memory/bare-PCB inflation', 'High (near term)', 'Volumes delayed; margin diluted (pass-through without mark-up); more inventory and debt'],
      ['Consumer mix rises again', 'Medium', 'Q1FY27 consumer 34% of revenue and margin 10.2%; FY24 showed 6% margins with a consumer-heavy mix'],
      ['Customer concentration', 'Medium', 'Top 10 customers 51% of Q1FY27 revenue; global clients dual-source'],
      ['PCB execution', 'Medium', 'New technology for Syrma; 40-50% utilisation and sub-10% margin in year one; ~₹1,600 cr over 3-5 years'],
      ['Minorities and deal complexity', 'Medium', 'Johari 49%, Elcome 40% (₹152 cr buy-out), PCB 25%, Elemaster and Kaga 40% belong to partners'],
      ['Management transition', 'Low-medium', 'New CEO from 29-Jun-2026 (from consulting); MD and chairman unchanged'],
      ['Equity issuance', 'Low-medium', 'An enabling ₹1,000 cr QIP resolution is renewed every AGM ("no immediate need", CFO)'],
    ], source: 'GAM Research; Q4FY26 and Q1FY27 calls' } },
    { callout: `**How we would act:** ${rating} at ₹${n0(price)} with a {{dcf.tp|inr}} target, because that is what the house rule gives and we accept it. The business has improved, and our forecasts are close to the street's; the gap is the price. At ${n1(X.sepNow)}x Sep-28E EPS the market pays well above anything Syrma has sustained since listing and above every published target. We would revisit below ~₹${n0(sellAbove)}, or if FY28 growth and margins clearly beat our forecasts.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Glossary', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['EMS / ESDM', 'Electronics manufacturing services / electronics system design and manufacturing: making electronic boards and products for other companies'],
      ['PCB / PCBA', 'Printed circuit board (the bare board) / printed circuit board assembly (the board with components mounted)'],
      ['Box build', 'Assembling a complete product (board, housing, wiring, testing), not just the board'],
      ['OEM / ODM', 'OEM: the client designs, Syrma builds. ODM: Syrma designs and owns the product design, then makes it for the client (higher margin)'],
      ['HDI / flex PCB / CCL', 'High-density interconnect boards; flexible boards; copper-clad laminate, the raw material for PCBs'],
      ['PLI', 'Production Linked Incentive: a government payment of a percentage of incremental sales made in India (Syrma: telecom and IT hardware)'],
      ['ECMS', 'Electronics Components Manufacturing Scheme: central support (capital and turnover-linked) for making components such as PCBs in India'],
      ['NWC days', 'Net working capital (inventory plus receivables less payables) expressed in days of sales'],
      ['Minorities / NCI', 'The share of a partly owned subsidiary\'s profit that belongs to the other shareholders'],
      ['QIP', 'Qualified institutions placement: a sale of new shares to institutional investors'],
      ['Forward P/E', 'Share price ÷ next full fiscal year\'s EPS'],
      ['Sep-28E', 'The 12 months to September 2028: half FY28E plus half FY29E'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation; here operating profit excluding other income'],
      ['DCF / FCFF', 'Discounted cash flow; free cash flow to the firm'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY23': '+62%: first year after the IPO; consumer volume push.',
  'ebitdaMargin@FY24': '6.4%: consumer 40% of revenue; low-margin volume.',
  'cfo@FY24': '−₹109 cr: inventory ₹1,004 cr and receivables ₹930 cr.',
  'sales@FY25': '+20%: consumer +7%; industrial +29%, auto +26%.',
  'sales@FY26': '+27%: consumer +8%, the rest +38%; Elcome from 16-Dec-2025 (~₹170 cr).',
  'ebitdaMargin@FY26': '11.3%: exports, ODM and MedTech up; includes ~₹38 cr net PLI.',
  'pat@FY26': 'Owners\' profit ₹318 cr; minorities ₹28 cr.',
  'cfo@FY26': '₹290 cr (53% of EBITDA); NWC 63 days.',
  'sales@FY27E': 'Guidance 35%+, "should exceed"; Q1 +67%.',
  'sales@FY28E': 'PCB plant from Apr-2027 (~₹250 cr external, our assumption).',
  'capex@FY27E': 'Organic ₹100-150 cr plus ~₹250 cr PCB phase 1, gross of subsidies.',
  'sales@Q1FY25': 'Consumer ₹617 cr in one quarter; margin 3.9%.',
  'sales@Q4FY25': '−19% YoY: consumer cut back.',
  'sales@Q2FY26': 'IT & railways ₹161 cr (laptops, memory).',
  'sales@Q4FY26': '+58%; first quarter with Elcome in full.',
  'sales@Q1FY27': '+68%: consumer front-loaded, auto +78%, healthcare +100%.',
  'opm@Q1FY27': '10.2%: higher consumer mix and component inflation.',
};

module.exports = { risks, glossary, statementNotes };
