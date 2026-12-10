// Emmvee report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./EMMVEE.ctx');
const { ruleText } = require('../../src/ratings');
const { F, A, n0, n1, b, price, MULT, evMULT, EVS, ALTEV, altEvTp, ebSep, ncSep27, evNow, evNow28, rating, buyBelow, sellAbove, medTp, mv, epsSep } = X;
const evMult = evMULT.base, dcfR = Math.round(mv('dcf').value / 10) * 10;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: an excellent operator at the top of a policy-made cycle; the price leaves no room for the cycle to turn',
  blocks: [
    { callout: `**What you are buying:** a focused Bengaluru maker of TOPCon cells (2.94 GW) and modules (10.3 GW) with the best margin among listed Indian peers (${n1(A.ebitdaMargin[b])}% in FY26), a 9.9 GW order book, a clean post-IPO balance sheet, and a 6 GW cell-and-module plant arriving by Mar-2027. FY26 ROE ${n1(A.roe[b])}%.` },
    { callout: `**What you are paying:** ${n1(evNow)}x our FY27E and ${n1(evNow28)}x our FY28E EV/EBITDA, and ${n1(price / F.eps[0])}x / ${n1(price / F.eps[1])}x FY27E / FY28E EPS, above the stock's ${n1(EVS.med)}x forward EV/EBITDA median since listing. Our target of {{dcf.tp|inr}} (${evMult}x Sep-28E EBITDA of ₹${n0(ebSep)} cr, less ₹${n0(-ncSep27)} cr of net debt; P/E cross-check ₹${n0(mv('pe').value)}) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['DCR and merchant-cell spreads hold at Q1FY27 levels through FY28 despite new cell capacity', 'Low-medium', 'Per-watt EBITDA on calls; DCR module prices'],
      ['6 GW line on time and above 60% utilisation in FY28; module utilisation above 50%', 'Medium', 'Commissioning (Dec-2026 / Mar-2027); quarterly output'],
      ['Working capital normalises: inventory days back towards 150', 'Medium', 'Half-year balance sheets; operating cash'],
      ['Wafer plant built on time for ALMM-III, keeping Emmvee ahead of the next rule', 'Low-medium', 'Board approval, equipment orders'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['DCR premium collapses as India\'s ALMM-II cell capacity catches up (Ambit\'s "oversupply has arrived")', 'Medium-high', `Each point of EBITDA margin ≈ ₹${n0(F.sales[1] / 100)} cr of FY28E EBITDA (~₹${n0(F.sales[1] / 100 * evMult / X.shares)} a share at ${evMult}x); the bear case ({{scen.bear.tp|inr}})`],
      ['A large customer defers or cancels (top five 53% of FY26 revenue)', 'Medium', 'Volumes and utilisation of the new line'],
      ['Execution: the 6 GW plant (₹5,500 cr) is larger than the whole FY26 gross block', 'Medium', 'Delays, start-up losses, interest on idle capital'],
      ['Policy change: ALMM timelines relaxed or import duties cut', 'Low-medium', 'Removes the premium at once'],
      ['Promoter sell-down to 75% and IPO lock-in expiries', 'High (timing open)', 'Supply of shares in a ~20% free float'],
      ['Technology shift (TOPCon to HJT/back-contact)', 'Low-medium', 'Write-downs; faster depreciation'],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** ${rating} on the house rule. This is not a call that Emmvee is a bad business; it is the best-run listed solar maker on margins. It is a call that the price (up ${Math.round((price / 217 - 1) * 100)}% from the IPO) already pays for margins that depend on a temporary cell shortage. Every own-history window gives ${Math.min(ALTEV.solarOnly, ALTEV.solar4)}-${ALTEV.noMove}x EV/EBITDA and a value below the price; only the street's 7.5-9x on our EBITDA (₹${n0(altEvTp.jm75)}-${n0(altEvTp.jef9)}) gets close to it. Our Sep-28E EPS (₹${n1(epsSep.base)}) is below the brokers'; the DCF (₹${n0(dcfR)}) shows what happens if the rent fades fully. The street's median target is ₹${n0(medTp)}. We would buy below ₹${n0(buyBelow)} and sell above ₹${n0(sellAbove)} on our target, and we would raise estimates if per-watt EBITDA holds once the new cell line is running.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Solar cell / module', 'A cell turns light into electricity; a module (panel) is many cells laminated behind glass. W or Wp = watt-peak, the rated output; MW / GW = million / billion watts.'],
      ['Ingot / wafer', 'Upstream steps: silicon is grown into ingots and sliced into wafers, which are made into cells.'],
      ['TOPCon / HJT / G12R', 'Cell technologies (tunnel-oxide passivated contact; heterojunction) and a larger wafer format.'],
      ['ALMM', 'Approved List of Models and Manufacturers: India\'s lists of approved modules (List-I), cells (List-II, from Jun-2026) and wafers (List-III, expected 2028).'],
      ['DCR / non-DCR', 'Domestic content requirement: modules made with Indian cells, required by government schemes and ALMM-II projects. Non-DCR modules use imported cells.'],
      ['Merchant cells', 'Cells sold to other module makers rather than used in-house.'],
      ['IPP / C&I', 'Independent power producer / commercial and industrial buyers of power or panels.'],
      ['Effective utilisation', 'Output as a share of installed capacity adjusted for working days and product format (company definition).'],
      ['IREDA', 'Indian Renewable Energy Development Agency, a state lender to renewable projects.'],
      ['Minimum public shareholding', 'Rule that at least 25% of a listed company\'s shares be held by the public, reached within a set period after listing.'],
      ['EV/EBITDA', 'Enterprise value (market value plus net debt) ÷ operating profit before depreciation.'],
      ['Forward multiple', 'Price or EV ÷ the next full fiscal year\'s earnings or EBITDA.'],
      ['Sep-28E', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['Sector move', 'How far the peer set\'s multiple at the as-of date sits above or below its own median over the same window.'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitdaMargin@FY23': '9.1%: a module assembler buying cells before the TOPCon cell line (our reading).',
  'sales@FY24': '+54%: module volumes; the cell line started during the year.',
  'capex@FY24': 'Cell line and module expansion; borrowings rose to ₹1,447 cr.',
  'sales@FY25': '+145%: first full year with own cells; order book 1.1 GW to 4.9 GW.',
  'ebitdaMargin@FY25': '30.9%: own cells sold into DCR projects.',
  'dep@FY25': 'Depreciation 3.7x as the cell line and new module lines came on stream.',
  'sales@FY26': '+116%: module output 1,482 MW to 2,999 MW, cells 534 MW to 1,520 MW; two 2.5 GW module lines added.',
  'pat@FY26': '+193%: margin 34.3% and lower finance cost after the Nov-2025 IPO repaid ₹1,621 cr of debt.',
  'cfo@FY26': 'Inventory +₹952 cr and receivables +₹531 cr: operating cash only 12% of EBITDA.',
  'interest@FY26': '₹155 cr; down to ₹11 cr a quarter by Q1FY27 after the IPO repayment.',
  'opm@Q4FY26': '32.8%: more non-DCR modules in a record revenue quarter.',
  'pat@Q1FY27': '+103% YoY: margin 35.2% and finance cost down from ₹53 cr to ₹11 cr.',
};

module.exports = { risks, glossary, statementNotes };
