// Aditya Infotech report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./CPPLUS.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, MULT, OWN, OWNB, OWNH1, ALT, rating, buyBelow, sellAbove, medTp, epsSep, sector, pc1, tpAt } = X;
const keep = 1 - 0.253; // share of PBT kept after tax
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * keep / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a winner in a protected market, priced for more; ${rating} on the house rule, with a regime-break flag`,
  blocks: [
    { callout: '**What you are buying:** India\'s leading CCTV brand, with ~43% of the market, the widest dealer and installer network, a plant running near capacity, a localisation plan and ~₹1,500 cr of fresh cash to double capacity. You are also buying a business whose share doubled in one year because a government rule removed its Chinese rivals, whose margin tripled in two years with help from cheap inventory, and whose profit has not yet turned into cash.' },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS. Against the stock's own history from Oct-2025 to Mar-2026 (median ${n1(OWNH1.med)}x) that is expensive; against the months since (median ${n1(OWNB.med)}x) it is in line. The house rule (${n1(OWN.med)}x × the ${pc1(sector)} peer move = ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}) gives {{dcf.tp|inr}}, below the street median of ₹${n0(medTp)}; EV/EBITDA (₹${n0(X.mv('ev').value)}) and the DCF (₹${n0(X.mv('dcf').value)}) point the same way even with the QIP cash added. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Margins hold at 15%+ as costs rise', 'Medium', `Q2FY27 and Q3FY27 margins; price increases vs DDR/SoC costs. Each 0.5pp of EBITDA margin in FY28-29E is worth ~₹${n0(tpPerPp(0.5))} a share at ${MULT.base}x`],
      ['Share keeps rising towards 55-60%', 'Medium', 'Frost & Sullivan updates; the Pro series in enterprise and government'],
      ['Cash conversion improves', 'Medium', 'Operating cash flow above 60% of profit in FY27; inventory days below 100'],
      ['The market keeps paying the post-break multiple', 'Medium', `The post-break window gives ${ALT.postBreak}x and ~₹${n0(tpAt(ALT.postBreak))}`],
      ['A lower price', '–', `Below ~₹${n0(sellAbove)} the rule no longer gives SELL; below ~₹${n0(buyBelow)} it gives BUY`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['STQC relaxed or Chinese-component rules eased', 'Low-medium', 'The share gains reverse; price competition returns at the low end'],
      ['Memory and SoC inflation outruns price increases', 'Medium', 'Q1FY27 gross margin already 100bp below Q4FY26; prices up 10-20% so far'],
      ['Competition among 40+ certified Indian brands', 'Medium-high', 'EMS firms can build for any brand; installers switch on price'],
      ['Working capital', 'Medium', 'Advance buying of chips; receivables 121 days at Mar-2026 (Screener)'],
      ['Execution of a much bigger capex plan', 'Medium', 'Kadapa Phase III and Greater Noida with ₹1,500 cr; first big build without a manufacturing partner'],
      ['Promoter selling after lock-ins; family pay', 'Medium', 'Promoters ~72% after the QIP; MD pay ₹31.9 cr in FY26'],
    ], source: 'GAM Research' } },
    { callout: `**How we would act:** ${rating} at ₹${n0(price)} with a {{dcf.tp|inr}} target, because that is what the house rule gives. We hold the view with an explicit caveat: the rule's ${MULT.base}x comes mostly from months when the market valued Aditya as a distributor that had caught a regulatory break (23-32x). Since April 2026 it has paid 40-51x for a market leader. If margins hold near 15% through the memory cycle and cash flow follows profit, the post-break ${ALT.postBreak}x is the better anchor and the stock is roughly fairly priced; if price competition among certified brands starts, even ${MULT.base}x will look generous.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Glossary', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['CCTV', 'Closed-circuit television: security cameras and the recorders that store their video'],
      ['Analogue (HD) vs IP camera', 'Analogue cameras send video over coaxial cable to a DVR; IP cameras are networked computers that send digital video to an NVR or the cloud (more features, ~2.7x the price)'],
      ['DVR / NVR', 'Digital / network video recorder'],
      ['STQC', 'Standardisation Testing and Quality Certification Directorate (MeitY): certifies that CCTV cameras meet India\'s security requirements; compulsory from 9-Apr-2025'],
      ['SoC', 'System-on-chip: the processor at the heart of a camera'],
      ['DDR / flash', 'Types of memory chip; their prices rose sharply from late 2025'],
      ['BOM', 'Bill of materials: the cost of the parts in a product'],
      ['System integrator (SI)', 'A firm that designs and installs security systems for projects'],
      ['EMS', 'Electronics manufacturing services: making products to another company\'s brand for a fee'],
      ['QIP', 'Qualified institutions placement: a sale of new shares to institutional investors'],
      ['Remeasurement gain', 'An accounting gain booked when a company takes control of a joint venture and revalues the stake it already held'],
      ['Forward P/E', 'Share price ÷ next full fiscal year\'s EPS'],
      ['Sep-28E', 'The 12 months to September 2028: half FY28E plus half FY29E'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation; here operating profit excluding other income'],
      ['Regime break', 'A lasting change in how the market values a stock, which makes its median multiple a poor guide'],
      ['DCF / FCFF', 'Discounted cash flow; free cash flow to the firm'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'otherIncome@FY25': '₹259 cr: includes the ₹248.6 cr gain on remeasuring the 50% AIL Dixon stake at the Sep-2024 buy-out.',
  'pat@FY25': '₹351 cr reported; ₹138 cr adjusted (excluding the ₹213 cr after-tax AIL Dixon gain).',
  'sales@FY26': '+36%: STQC removes Chinese brands; market share 20% to 43%; price increase in Q4.',
  'ebitdaMargin@FY26': '13.4% (8.0% in FY25): own-brand mix, low-cost inventory, Q4 price rise.',
  'eps@FY26': 'Pro forma ₹30.01 on 12.26 cr post-QIP shares; reported ₹31.24.',
  'cfo@FY26': '₹13 cr: inventory +₹233 cr, receivables +₹365 cr.',
  'capex@FY26': '₹136 cr: housing plant, lens line, Kadapa capacity.',
  'sales@FY27E': 'CP PLUS +71% (volume ~+28%, price ~+25-30%); Dahua down to ~₹120-150 cr.',
  'otherIncome@FY27E': 'Includes ~₹44 cr interest on the Sep-2026 QIP cash.',
  'sales@FY28E': 'Share gains slow; capacity doubles by FY28.',
  'pat@Q2FY25': '₹234 cr: includes the AIL Dixon remeasurement gain.',
  'sales@Q1FY26': '+16%: the STQC transition muted market demand (management, Q4FY26 call).',
  'ebitda@Q4FY26': '18.1% margin: low-cost inventory and the Jan/Mar-2026 price rises; management called it a one-off.',
  'sales@Q1FY27': '+89.5%: CP PLUS 87% of revenue, IP 79% of CP PLUS.',
};

module.exports = { risks, glossary, statementNotes };
