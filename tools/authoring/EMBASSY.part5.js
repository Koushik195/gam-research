// Embassy REIT part 5: risks & honest summary, annotated statements, glossary, statement notes.
const X = require('./EMBASSY.ctx');
const { n0, n1, n2, price, DPU, dpuSep, OWN, MULT, rating, NAV, yieldFY28, SENS, V } = X;
const DPU_ALL = [24.39, 21.48, 21.76, 21.71, 21.33, 23.01, 25.28, ...DPU];

const risks = {
  id: 'risks', nav: 'Risks & summary', kicker: 'Risks & honest summary', title: 'What you buy, what you pay, and what would change our mind',
  blocks: [
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'FY27 DPU guidance', v: '₹27.00-28.60', d: 'midpoint +10%' },
      { k: 'Forward yield (FY28E)', v: `${n1(yieldFY28)}%`, d: `median ${n1(100 / OWN.median)}% since 2021` },
      { k: 'Occupancy', v: '90%', d: 'guided 92-93% in FY27' },
      { k: 'Net debt / GAV', v: '31%', d: 'average cost 7.32%' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'Company; GAM Research' } },
    { exhibit: { type: 'table', title: 'Risks', head: ['Risk', 'What would happen', 'Likelihood'], wide: [1], rows: [
      ['GCC demand slows', 'Leasing of the 4.6 msf vacancy and new blocks slips; occupancy stalls near 90%; DPU growth halves', 'Medium'],
      ['Interest rates rise', 'FY27-28 maturities (~₹8,600 cr) reprice; each 25 bp on all debt costs ₹0.61 of DPU', 'Medium'],
      ['Bengaluru concentration', '75% of GAV in one city: any local oversupply or infrastructure problem hits rents', 'Low-medium'],
      ['Sponsor acquisitions', 'A purchase at a yield below Embassy\'s cost of capital or funded by cheap units dilutes DPU', 'Medium'],
      ['Hotels', 'New operator for Embassy One after Four Seasons; Hilton ramp-up slower than planned', 'Low'],
      ['Governance / disclosure', 'A repeat of the 2024-25 SEBI disclosure issues would hurt the REIT\'s standing with institutions', 'Low'],
      ['Tax on distributions', '81% of Q1FY27 distribution was debt repayment; a change in its tax treatment would cut post-tax yields', 'Low-medium'],
    ], source: 'GAM Research' } },
    { h: 'Honest summary' },
    { bullets: [
      `**What you buy:** a share of rent from India's best-located office campuses, let mainly to global companies, with occupancy rising and in-place rent 8% below market.`,
      `**What you pay:** ₹${n2(price)}, a ${n1(yieldFY28)}% FY28E yield and ${n2(NAV.pNav)}x Mar-2026 NAV: cheaper than the stock's own median and than its two seasoned peers.`,
      `**Rating:** ${rating}, target {{dcf.tp|inr}} (${n1(MULT.base)}x Sep-28E DPU of ₹${n2(dpuSep)}). Low conviction: ${SENS.slice(1).filter(r => r.rating !== rating).length} of five sensitivity rows give a different rating.`,
      '**What would change our mind:** DPU guidance cut; occupancy not rising by Q4FY27; an acquisition from the sponsor at a yield below ~7.5%; or the units re-rating above ₹460 (a 6.6% yield on FY28E) without a rise in DPU.',
    ] },
    { callout: '**How we would act:** accumulate below about ₹440 for the yield and growth; take profits near the target. This is a total-return idea of roughly 7% yield plus 8-10% DPU growth, not a re-rating story.' },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA (ex other income)', hl: true }, { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
      { key: 'dep', name: 'Depreciation' }, { key: 'interest', name: 'Finance cost', fn: "g('A.interest')[i] ?? [1680,1800,1900][i - 7]" }, { key: 'otherIncome', name: 'Other income (actuals incl. exceptional items)' },
      { key: 'pbt', name: 'Profit before tax' }, { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'dpu', name: 'Distribution per unit, DPU (₹)', fmt: 'n1', fn: `[${DPU_ALL.join(',')}][i]`, hl: true }, { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'EBITDA' }, { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' }, { key: 'interest', name: 'Finance cost' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
    ['REIT', 'Real estate investment trust: a listed trust that owns rent-earning property and must pay out at least 90% of its distributable cash.'],
    ['DPU', 'Distribution per unit: cash paid to unitholders per unit (interest, dividend and repayment of SPV debt).'],
    ['P/DPU, distribution yield', 'Unit price ÷ DPU; its inverse (DPU ÷ price) is the distribution yield. 16x = a 6.25% yield.'],
    ['NOI', 'Net operating income: rent and other property revenue less direct property costs and property tax.'],
    ['NDCF', 'Net distributable cash flow: the cash a REIT can distribute after interest, tax and working capital.'],
    ['GAV / NAV', 'Gross asset value of the properties (independent valuer); net asset value = GAV plus other assets less debt and other liabilities.'],
    ['SPV', 'Special purpose vehicle: the company that owns each property under the trust.'],
    ['GCC', 'Global capability centre: a multinational\'s own back-office, technology or research centre in India.'],
    ['WALE', 'Weighted average lease expiry, assuming tenants use their renewal options.'],
    ['MTM', 'Mark-to-market: how far market rent is above the rent tenants pay now.'],
    ['msf', 'Million square feet.'],
    ['Cap rate', 'Capitalisation rate: rent ÷ property value; the valuer\'s exit yield.'],
    ['Sep-28E', 'The twelve months to Sep-2028: ½ FY28E + ½ FY29E.'],
  ], source: 'GAM Research' } }],
};

const statementNotes = {
  'sales@FY21': 'TechVillage (9.6 msf) bought in Dec-2020: revenue +12% despite Covid.',
  'sales@FY22': 'First full year of TechVillage: +24%.',
  'pat@FY23': 'Net profit fell to ₹506 cr: tax 24% of profit before tax and depreciation of ₹1,128 cr (Screener).',
  'pat@FY25': 'Net profit ₹1,624 cr includes a ₹1,431 cr tax credit (deferred tax); profit before tax was only ₹193 cr after ₹1,783 cr of depreciation (Screener).',
  'pat@FY26': 'Net profit ₹339 cr: tax was 70% of profit before tax (deferred tax); other income included ₹214 cr of exceptional items.',
  'sales@FY26': 'Revenue +13% to ₹4,582 cr: occupancy 87% to 90%, new blocks at Manyata and Splendid TechZone, full year of TechVillage Parcel 8.',
  'sales@Q1FY27': 'Revenue +17% YoY to ₹1,241 cr; DPU ₹6.31 (+9%).',
  'pat@Q1FY27': 'Net profit ₹195 cr after a 35% tax rate.',
  'pat@Q4FY26': 'Loss of ₹430 cr: tax charge of 333% of profit before tax (deferred tax) in Q4FY26.',
  'pat@Q2FY25': 'Net profit ₹1,530 cr: a tax credit (−1,348% of profit before tax) in Q2FY25.',
};

module.exports = { risks, statements, glossary, statementNotes };
