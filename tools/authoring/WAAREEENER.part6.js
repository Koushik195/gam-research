// Waaree Energies report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./WAAREEENER.ctx');
const { ruleText } = require('../../src/ratings');
const { F, A, n0, n1, b, price, OWN, MULT, ALT, altTp, evMULT, EVS, ALTEV, altEvTp, ebSep, evNow, rating, buyBelow, sellAbove, epsCagr, medTp, mv, epsSep } = X;
const peMult = MULT.base, evMult = evMULT.base, dcfR = Math.round(mv('dcf').value / 10) * 10;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a strong executor in a policy-made market; the price is fair for FY28 earnings we only partly believe',
  blocks: [
    { callout: `**What you are buying:** India's largest solar module maker (~26 GW incl. Texas), 5.4 GW of cells going to 15.4 GW, a ₹61,500 cr order book, a fast-growing retail franchise, a profitable listed EPC arm (74.46% of WRTL), and a ₹22,000 cr build-out into wafers, glass, storage, T&D and hydrogen equipment. FY26 ROE ${n1(A.roe[b])}%; net cash at Jun-2026.` },
    { callout: `**What you are paying:** ${n1(evNow)}x our FY27E EV/EBITDA and ${n1(price / F.eps[0])}x / ${n1(price / F.eps[1])}x FY27E / FY28E EPS (after minorities), below the stock's ${n1(EVS.med)}x forward EV/EBITDA median since Mar-2025. Our target of {{dcf.tp|inr}} (${evMult}x Sep-28E EBITDA of ₹${n0(ebSep)} cr, plus net cash, less minorities; P/E cross-check ₹${n0(mv('pe').value)}) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['EBITDA back to ~₹2,000 cr a quarter by Q3-Q4FY27 (guidance met)', 'Medium', 'Quarterly EBITDA and DCR volumes'],
      ['10 GW cell line listed and ramping on time; integration ~65% by Dec-2026', 'Medium-high', 'Cell output: 1.2 GW (Q2), 1.5 GW (Q3) guided'],
      ['US duties hit rivals more than Waaree; Texas phase II and Arizona fill; 45X cash arrives', 'Medium', 'ITC decision, US utilisation, credit sales'],
      ['New businesses win orders at good margins (BESS cells for FEOC markets, transformers)', 'Low-medium', 'Order books disclosed each quarter'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['DCR premium compresses as ALMM-II cell supply rises; non-DCR prices stay at $0.13-0.14/Wp', 'Medium-high', `Each point of EBITDA margin ≈ ${Math.round(F.sales[1] / 100 * 0.705 / X.shares / F.eps[1] * 100)}% of FY28E EPS; the bear case ({{scen.bear.tp|inr}})`],
      ['US: duty orders, EAPA penalties beyond the ₹295 cr provision, IRA/45X changes', 'Medium', '36% of the order book is US domestic, 24% exports'],
      ['Capex overrun or slow ramps across eight new businesses; equity dilution from the QIP', 'Medium', 'ROE falls further; up to ₹10,000 cr of new equity (~15% of market value)'],
      ['Technology shift (TOPCon to HJT/back-contact) strands cell lines', 'Low-medium', 'Write-downs; faster depreciation'],
      ['Working capital: inventory and receivables keep absorbing cash', 'Medium', 'CFO stayed at 27% of EBITDA in FY26'],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** ${rating} on the house rule, with conditions. The method is not stretched: every window we tried gives ${Math.min(ALTEV.last12, ALTEV.listing)}-${ALTEV.noMove}x EV/EBITDA, and the peers (ex-Premier) have hardly moved. The risk is the earnings line. Our Sep-28E EBITDA (₹${n0(ebSep)} cr) and EPS (₹${n1(epsSep.base)}) already sit below the brokers', but they still need the cell ramp, US plants and DCR pricing to work; the DCF (₹${n0(dcfR)}) shows what happens if the rents fade. The street's ₹${n0(medTp)} is close to ours. We would buy below ₹${n0(buyBelow)} and sell above ₹${n0(sellAbove)} on our target, and we would cut estimates if Q2FY27 EBITDA stays near Q1's adjusted ₹1,091 cr.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Solar cell / module', 'A cell turns light into electricity; a module (panel) is many cells laminated behind glass. Wp = watt-peak, the rated output.'],
      ['Ingot / wafer / polysilicon', 'Upstream steps: purified silicon (polysilicon) is grown into ingots and sliced into wafers, which become cells.'],
      ['TOPCon / HJT / G12R', 'Cell technologies (tunnel-oxide passivated contact; heterojunction) and a wafer size; newer ones convert more light.'],
      ['ALMM', 'Approved List of Models and Manufacturers: India\'s list of approved modules (List-I), cells (List-II, from Jun-2026) and wafers (List-III, expected 2028).'],
      ['DCR', 'Domestic content requirement: projects that must use Indian-made cells and modules; DCR modules sell at a premium.'],
      ['BCD', 'Basic customs duty on imports.'],
      ['IRA / 45X credit', 'US Inflation Reduction Act; section 45X pays US manufacturers a credit per watt of modules made in the US.'],
      ['FEOC / UFLPA', 'US rules restricting supply from "foreign entities of concern" (mainly China) and goods linked to forced labour.'],
      ['AD / CVD', 'Anti-dumping and countervailing (anti-subsidy) duties on imports.'],
      ['EAPA', 'US Enforce and Protect Act: lets US Customs investigate evasion of duties.'],
      ['BESS', 'Battery energy storage system (cells, packs and containers).'],
      ['EPC / IPP', 'Engineering, procurement and construction of plants / independent power producer.'],
      ['PLI', 'Production-linked incentive: Indian government payments per unit of eligible local output.'],
      ['Minorities', 'Outside shareholders\' share of profit in subsidiaries that Waaree consolidates (e.g. 25.54% of WRTL).'],
      ['Forward P/E', 'Share price ÷ the next full fiscal year\'s EPS.'],
      ['Sep-28E EPS', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['Sector move', 'How far the peer set\'s P/E at the as-of date sits above or below its own median over the same window.'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY23': '+137%: volume growth in the first full year of the ALMM regime (our reading; segment detail not disclosed for FY23).',
  'ebitdaMargin@FY23': '3.7% to 12.4%: protected domestic pricing and exports (our reading).',
  'otherIncome@FY24': 'Includes a ₹373 cr exceptional gain (Screener nets exceptional items into other income).',
  'sales@FY26': '+84%: module output 7.1 to 12.65 GW; retail ₹5,515 cr (+84%); overseas ₹8,755 cr; 45X credits ₹350 cr.',
  'ebitdaMargin@FY26': '22.3%: own cells (2.3 GW) sold into DCR projects and US-made modules with 45X credits.',
  'dep@FY26': 'Depreciation 2.5x as the cell plant and Texas lines came on stream.',
  'otherIncome@FY26': 'Net of the ₹294.78 cr EAPA provision (exceptional); before it ₹708 cr, mostly interest.',
  'pat@FY26': 'After ₹173 cr of minorities and the EAPA provision.',
  'cfo@FY26': 'Inventory +₹3,164 cr and receivables +₹1,425 cr: CFO only 27% of EBITDA.',
  'otherIncome@Q3FY26': 'After the ~₹295 cr EAPA provision (exceptional, netted by Screener).',
  'opm@Q3FY26': '25.5%: the peak, with strong exports and DCR mix.',
  'opm@Q1FY27': '18.2% reported; 14.4% excluding the ~₹349 cr US tariff refund.',
  'sales@Q1FY27': 'Includes ~₹349 cr of refunded US reciprocal tariffs; module output 3.24 GW (4.2 GW in Q4FY26).',
};

module.exports = { risks, glossary, statementNotes };
