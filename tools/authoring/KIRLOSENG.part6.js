// Kirloskar Oil Engines report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./KIRLOSENG.ctx');
const { ruleText } = require('../../src/ratings');
const { F, A, n0, n1, b, price, shares, OWN, MULT, ALT, altTp, SOTP, rating, buyBelow, sellAbove, epsCagr, medTp } = X;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a franchise worth owning at the right price, and this is not it',
  blocks: [
    { callout: `**What you are buying:** India's volume leader in small and mid gensets, gaining share, with a growing aftermarket, a first foothold in data centres and a capacity build-out that could double the business by FY30 if orders come. Plus a pumps company (KFD) and an NBFC (Arka) that together add ~₹${n0(SOTP.base.kfd + SOTP.base.arka)} a share on our numbers. Standalone net cash ~₹550 cr before the capex.` },
    { callout: `**What you are paying:** ₹${n0(price)}, or ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E standalone EPS (subsidiaries in the price) for ~${Math.round(epsCagr)}% EPS growth a year: more than Cummins India pays on its forward earnings, for a business with an EBITDA margin 8 points lower. Our target of {{dcf.tp|inr}} uses ${MULT.base}x for the standalone business; even the street's 35x on our EPS gives ₹${n0(altTp.street35)}. The street median (₹${n0(medTp)}) needs both its higher EPS and a post-FY24 multiple.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['A second (and third) hyperscale data-centre order', 'Medium', 'Order announcements; Powergen growth above 25%'],
      ['EBITDA margin back above 13% as price increases flow through', 'Medium', 'Quarterly standalone margin from Q2FY27'],
      ['New Kagal and HHP capacity filling quickly (FY28-29)', 'Medium', 'Revenue per rupee of gross block; utilisation commentary'],
      ['Arka separated or sold at book or better', 'Low-medium (stepwise, long term)', 'Board announcements; Arka ROE'],
      ['GAM Research adopts the post-break window for re-rated stocks', 'n.a.', `Post-Apr-2024 window gives ${ALT.postBreak}x and ₹${n0(altTp.postBreak)}: still below the price`],
      ['A de-rating that brings the price near our base', 'n.a.', `We would turn positive below ₹${n0(buyBelow)} (BUY threshold on our target)`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['HyperNext stays a one-off and the new capacity runs well below full use', 'Medium', 'Higher depreciation on flat volumes; the bear case ({{scen.bear.tp|inr}})'],
      ['Price competition and commodity inflation keep margins at 11-12%', 'Medium', `Each point of EBITDA margin ≈ ${Math.round(F.sales[1] / 100 * 0.745 / shares / F.eps[1] * 100)}% of FY28E EPS`],
      ['Arka needs more equity from KOEL, or credit costs rise', 'Low-medium', 'Cash diverted from the engine business; lower Arka value'],
      ['Family dispute escalates (non-compete under the 2009 deed)', 'Low-medium', 'Restrictions on pumps or other businesses; management distraction'],
      ['Energy transition away from diesel backup (batteries, gas, grid reliability)', 'Low (to FY29)', 'Long-term growth and terminal value'],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** ${rating} on the house rule, with a flag. KOEL is a better company than it was in 2021: higher margins, share gains and a credible push into high horsepower. But the rule's ${n1(OWN.med)}x median reflects years when the market paid ~10-18x for this franchise, and our EPS is well below the street's. Even the most generous window we can justify (post-Apr-2024, ${ALT.postBreak}x) gives ₹${n0(altTp.postBreak)}. ${ruleText} We would turn more positive below ₹${n0(buyBelow)}, or on evidence that the new capacity is filling with data-centre and HHP orders at better margins.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Genset', 'Generator set: an engine coupled to an alternator, used for backup or prime power.'],
      ['kVA', 'Kilovolt-ampere, the rating of a genset; 2,500 kVA is roughly 2 MW.'],
      ['CPCB IV+', 'Central Pollution Control Board emission norms for gensets (2023): electronic engines and exhaust after-treatment.'],
      ['CEV BS-V', 'Emission norms for construction-equipment engines (Jan-2025).'],
      ['HHP', 'High horsepower: gensets above ~750 kVA for data centres, hospitals and large buildings.'],
      ['Optiprime', 'KOEL\'s modular multi-engine power system for data centres and mission-critical sites.'],
      ['Hyperscale data centre', 'A very large data centre built for a cloud or AI operator.'],
      ['Standalone / consolidated', 'Standalone = the listed company only (here the B2B engines business); consolidated adds subsidiaries (KFD, Arka, overseas).'],
      ['KFD', 'KOEL Fluid Dynamics (formerly La-Gajjar Machineries): the pumps subsidiary.'],
      ['NBFC', 'Non-banking financial company: a lender that is not a bank (here Arka Fincap).'],
      ['AUM', 'Assets under management: a lender\'s loan book.'],
      ['ROE', 'Return on equity: net profit ÷ average shareholders\' equity.'],
      ['P/B', 'Price ÷ book value (shareholders\' equity) per share.'],
      ['Residual income', 'Book value plus the present value of profits above the cost of equity; a lender earning below its cost of equity is worth less than book.'],
      ['SOTP', 'Sum of the parts: valuing each business separately and adding them up.'],
      ['Forward P/E', 'Share price ÷ the next full fiscal year\'s EPS.'],
      ['Sep-28E EPS', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation (Screener basis, excluding other income).'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
      ['Sector move', 'How far the peer set\'s P/E at the as-of date sits above or below its own median over the window.'],
      ['Regime break', 'A lasting change in how the market values a stock (here the FY25 re-rating), which makes a long historical median less representative.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '-6%: COVID lockdowns (standalone, then including B2C pumps).',
  'sales@FY22': '+22%: recovery across gensets and industrial engines.',
  'ebitdaMargin@FY22': '8.2%: the lowest margin of the decade, as material cost rose to 69% of revenue.',
  'sales@FY23': '+25%: broad-based growth; margin recovers to 10.4%.',
  'sales@FY25': 'Restated: excludes the B2C pumps business (discontinued from FY25 in the FY26 accounts); FY24 includes it. Like-for-like B2B growth is not comparable with FY24.',
  'pat@FY25': 'Includes ₹42 cr of profit from the discontinued B2C business and +₹21 cr of exceptional items.',
  'sales@FY26': '+25% (B2B, continuing): Powergen +32%, Industrial +22%, Distribution +15%, International +21%.',
  'otherIncome@FY26': 'Screener basis: reported other income ₹40.7 cr, less exceptional items ₹29.7 cr, plus ₹19.5 cr of discontinued B2C profit.',
  'pat@FY26': '₹461 cr including ₹19.5 cr from discontinued B2C (to 10-Oct-2025); continuing operations ₹441.5 cr.',
  'capex@FY26': '₹317 cr: Kagal capacity build-out under way (₹700 cr plan).',
  'otherIncome@Q3FY26': 'Negative on Screener\'s basis: −₹20 cr exceptional item netted against other income.',
  'opm@Q1FY27': '11.2%: employee cost +39% (increments, ESOPs, hiring), commodity costs ahead of price increases, weaker exports.',
  'sales@Q1FY27': '+16%: Powergen +18%, Industrial +19%, Distribution +20%, International −11%.',
};

module.exports = { risks, glossary, statementNotes };
