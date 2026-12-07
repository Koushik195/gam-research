// Premier Energies report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./PREMIERENE.ctx');
const { ruleText } = require('../../src/ratings');
const { F, A, n0, n1, b, price, evMULT, EVS, ALTEV, altEvTp, ebSep, evNow, rating, buyBelow, sellAbove, medTp, mv, epsSep, Q1 } = X;
const evMult = evMULT.base, dcfR = Math.round(mv('dcf').value / 10) * 10;
const ptEps = Math.round(F.sales[1] / 100 * (1 - 0.26) / X.shares / F.eps[1] * 100); // 1 pt of FY28E margin as % of FY28E EPS

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a well-run cell maker at a fair-to-cheap price, with a margin the whole industry is trying to take',
  blocks: [
    { callout: `**What you are buying:** one of India's few large, high-utilisation solar cell makers (3.6 GW at 92%, going to 10.6 GW), 11.1 GW of modules, a ₹${n0(Q1.orderBook)} cr order book (all domestic, DCR modules sold out for FY27), 51% of a fast-growing transformer maker, and a debt-funded build-out into wafers, storage and inverters. FY26 ROE ${n1(A.roe[b])}%; net debt ₹${n0(Q1.netDebt)} cr at Jun-2026.` },
    { callout: `**What you are paying:** ${n1(evNow)}x our FY27E EV/EBITDA and ${n1(price / F.eps[0])}x / ${n1(price / F.eps[1])}x FY27E / FY28E EPS (after minorities), against the stock's ${n1(EVS.med)}x forward EV/EBITDA median since Mar-2025. Our target of {{dcf.tp|inr}} (${evMult}x Sep-28E EBITDA of ₹${n0(ebSep)} cr, less net debt and minorities; P/E cross-check ₹${n0(mv('pe').value)}) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['7 GW line at ~70% in Q4FY27 and ~90% in FY28, at 29-30% group margin (guidance)', 'Medium', 'Quarterly cell output and margin'],
      ['DCR demand from C&I after Dec-2026 and KUSUM/PM Surya Ghar successor schemes keep DCR prices near 22-24 cents', 'Medium', 'Order inflow and realisations'],
      ['Rivals\' cell lines stay slow to ramp (below 20% utilisation, per an investor on the Q1 call)', 'Medium', 'ALMM-II list additions, DCR cell prices'],
      ['Transcon trebles on time; BESS/inverter partners chosen and orders won at decent margins', 'Low-medium', 'Segment results from Q1FY27'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['DCR premium collapses as ALMM-II cell capacity catches up with demand (FY28-29)', 'Medium-high', `Each point of EBITDA margin ≈ ${ptEps}% of FY28E EPS; the bear case ({{scen.bear.tp|inr}})`],
      ['Slow ramp or yield problems on the 7 GW line; technology shift (TOPCon to back-contact/tandem) strands lines on 5-year lives', 'Medium', 'FY28 EBITDA below our ₹{{F.ebitda.1|num}} cr; write-downs'],
      ['Policy: ALMM-II deadlines extended again, DCR schemes not renewed after Mar-2027', 'Low-medium', 'Demand and pricing reset towards the non-DCR market'],
      ['Capex overrun or equity raise under the ₹5,000 cr enabling resolution (~13% of market value)', 'Medium', 'Dilution; ROE falls further'],
      ['Promoter and pre-IPO investor selling continues', 'Medium', 'Overhang on the stock'],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** ${rating} on the house rule, with conditions. The method is not stretched: the base (${evMult}x) sits at the stock's own median after a small sector adjustment, and even the post-de-rating window (last 12 months, ${ALTEV.last12}x) gives ₹${n0(altEvTp.last12)}, above the price. The risk is the earnings line: our Sep-28E EBITDA (₹${n0(ebSep)} cr) and EPS (₹${n1(epsSep.base)}) already assume margins drifting to the mid-20s, but a faster fall in DCR prices would take the bear case (₹{{scen.bear.tp|num}}). The DCF (₹${n0(dcfR)}) is the warning that the market is paying for policy-protected returns. The street's ₹${n0(medTp)} is close to ours. We would buy below ₹${n0(buyBelow)} and sell above ₹${n0(sellAbove)} on our target, and we would cut estimates if the new line is below ~50% utilisation by Q3FY27.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Solar cell / module', 'A cell turns light into electricity; a module (panel) is many cells laminated behind glass. Wp = watt-peak, the rated output.'],
      ['Ingot / wafer', 'Upstream steps: silicon is grown into ingots and sliced into wafers, which become cells.'],
      ['Mono PERC / TOPCon / G12R / Zero Busbar', 'Cell technologies (older PERC; newer, more efficient TOPCon), a larger wafer size, and a design that uses less silver.'],
      ['ALMM', 'Approved List of Models and Manufacturers: India\'s list of approved modules (List-I), cells (List-II, from Jun-2026) and wafers (List-III, from mid-2028).'],
      ['DCR', 'Domestic content requirement: projects (rooftop subsidy, PM-KUSUM, government) that must use Indian-made cells and modules; DCR modules sell at a premium.'],
      ['PM Surya Ghar / PM-KUSUM', 'Government schemes for rooftop solar on homes and for solar pumps and farm-feeder plants.'],
      ['C&I', 'Commercial and industrial buyers of solar power (open access, captive).'],
      ['CUF / utilisation', 'Actual output as a share of rated capacity.'],
      ['BESS', 'Battery energy storage system (cells, packs and containers).'],
      ['GVA / HV / EHV', 'Giga volt-amperes (transformer capacity) / high and extra-high voltage.'],
      ['AD / CVD', 'Anti-dumping and countervailing (anti-subsidy) duties on imports.'],
      ['Minorities', 'Outside shareholders\' share of subsidiaries Premier consolidates (e.g. 49% of Transcon).'],
      ['EV/EBITDA', 'Enterprise value (market value plus net debt and minorities) ÷ operating EBITDA.'],
      ['Forward multiple', 'Price (or EV) ÷ the next full fiscal year\'s EPS (or EBITDA).'],
      ['Sep-28E', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['Sector move', 'How far the peer set\'s multiple at the as-of date sits above or below its own median over the same window.'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitdaMargin@FY22': '4.0%: small, sub-scale lines and imported-cell pressure; net loss.',
  'sales@FY24': '+120%: new cell and module capacity; ALMM-I in force.',
  'ebitdaMargin@FY24': '5.5% to 15.2%: DCR demand for Indian cells (our reading).',
  'sales@FY25': '+107%: cells ₹1,679 cr, modules ₹4,545 cr; net of a ₹80 cr liquidated-damages provision.',
  'dep@FY25': '₹498 cr: accelerated depreciation on old Mono PERC lines.',
  'ebitdaMargin@FY25': '27.3%: DCR cells and modules; Premier one of few Indian cell suppliers.',
  'sales@FY26': '+20%: modules ₹6,048 cr, cells ₹1,566 cr; includes a ₹77 cr reversal of the FY25 liquidated-damages provision.',
  'otherIncome@FY26': 'Bank interest, investment gains, government grants (₹43 cr) and an FX gain.',
  'capex@FY26': '₹2,997 cr: 5.6 GW Seetharampur modules and the 7 GW Naidupeta cell line.',
  'cfo@FY26': 'Inventory +₹712 cr; CFO 53% of EBITDA.',
  'dep@Q3FY26': '₹70 cr: accelerated depreciation on old lines ended.',
  'pat@Q1FY27': 'After ₹9 cr of minorities (Transcon consolidated from 3-Apr-2026).',
  'sales@Q1FY27': 'Includes Transcon ₹106 cr; modules ₹1,740 cr, cells ₹590 cr (PL).',
};

module.exports = { risks, glossary, statementNotes };
