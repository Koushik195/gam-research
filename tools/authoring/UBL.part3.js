// United Breweries report, part 3: premium vs mainstream (volume vs realisation), states & route to market, weather /
// inputs / capacity, and the parent (Heineken: ownership, control, royalties, the Mallya stake, the CCI case).
const X = require('./UBL.ctx');
const { C, D, F, A, n0, n1, pc, SQ, FY26, Q1, LINES, prem0, main0, YRS, AS0 } = X;
const BL = AS0.businessLines.premium, OW = D.ownership;

const premium = {
  id: 'premium', nav: 'Premium vs mainstream', kicker: 'Portfolio', title: `Premium vs mainstream: premium is ~10-11% of revenue, its volume growth slowed from 46% (Q1FY26) to 7% (Q1FY27) against a 20-25% target; mainstream Kingfisher is the volume and the cash. Growth has come from volume, not price: revenue per case +3% a year`,
  blocks: [
    { p: `UBL does not report revenue by tier; it gives premium as "10 to 11%" of revenue (Q1FY27 call) and growth rates. Premium volume grew 46% in Q1FY26 and 16% in Q4FY26 on a small base, then only 7% in Q1FY27, partly because UBL cut spending in markets where premium lost money (+17% excluding those cuts). Q1FY27 was the first quarter in which premium earned an above-average margin, after localising production (brewing premium beer closer to its markets), better bottle collection and fewer trade discounts. The company targets 20-25% a year for premium and ~20% of revenue in the medium term (CMD, Sep-2026). **Volume vs price:** from FY24 to FY26 volume grew ~3.5% a year and revenue per case ~3% a year (₹420 → ₹446). In FY27 the reported price will look weaker than the underlying (+4%) because more volume comes from contract brewers (booked net: ~4% drag in Q1) and exports earn less.` },
    { exhibit: { type: 'table', title: 'Our revenue split (₹ crore; premium from the company\'s share, mainstream = the rest of model revenue)', head: ['', 'FY26', ...YRS], rows: [
      ['Premium revenue', n0(prem0), ...LINES.map(r => n0(r.prem))],
      ['  growth', '–', ...LINES.map(r => pc(r.premG))],
      ['  share of revenue', `${BL.baseSharePct}%`, ...LINES.map(r => `${n1(r.premShare)}%`)],
      ['Mainstream and economy revenue', n0(main0), ...LINES.map(r => n0(r.main))],
      ['  growth', '–', ...LINES.map(r => pc(r.mainG))],
      { hl: true, cells: ['**Total = model revenue**', `**${n0(A.sales[X.b])}**`, ...F.sales.map(v => `**${n0(v)}**`)] },
      ['Volume (mn cases) / revenue per case (₹)', `207 / ${n0(A.sales[X.b] * 1e7 / 207e6)}`, ...F.volume.map((v, i) => `${n0(v / 1e6)} / ${n0(F.revPerUnit[i])}`)],
    ], source: 'Q1FY27 call (premium 10-11% of revenue); CMD coverage (20-25% premium growth target); GAM estimates (checked against model revenue in UBL.ctx.js)' } },
    { callout: `**Our read:** premium is the right strategy and it is finally profitable, but at ~11% of revenue it cannot carry the company's margin on its own. Even at our +${BL.growth[0]}% a year, premium reaches only ~${n1(LINES[2].premShare)}% of revenue by FY29E; the 20% target is a FY30s story. Mainstream Kingfisher (and its price approvals) still decides UBL's profit.` },
  ],
};

const states = {
  id: 'states', nav: 'States, pricing & route to market', kicker: 'States', title: 'States, pricing and route to market: every state is its own market; reform states (Karnataka, Maharashtra) boom while UBL walks away from unprofitable ones (Haryana, West Bengal) and fights for price approvals',
  blocks: [
    { exhibit: { type: 'table', title: 'State by state (what was said or published by 30-Sep-2026)', head: ['State', 'What happened', 'Effect on UBL'], wide: [1, 2], rows: [
      ['Karnataka', 'Alcohol-in-beverage excise from 11-May-2026; beer MRPs −20-25%; beer sales +54.7% in the first month after −11.3% in FY26', 'Category +30-35%, >50% in recent months; UBL\'s two breweries there are getting full'],
      ['Maharashtra', '2025 excise changes raised spirits taxes, not beer; Maharashtra Made Liquor created for local spirits', 'Category +20%; strong economy-segment growth; MML impact on beer not yet visible'],
      ['Telangana', 'Base price unrevised from 2019-20; ~₹900 cr of dues (Jul-2024); UBL suspended supply on 8-Jan-2025', 'Shows the price-approval risk; new can line commissioned in Jul-2026'],
      ['Haryana', 'Beer not sold at MRP; UBL cut trade discounts', 'Significant volume drop in Q1FY27 by choice'],
      ['West Bengal', 'Imported from other states at high logistics and tax cost', 'Weak; local capacity planned "in the next few months"'],
      ['Uttar Pradesh', 'Beer shops expanding from 6,000 to 11,000; UBL served via contract brewery', 'Greenfield brewery to start in FY27'],
      ['Jharkhand, Andhra Pradesh', 'Retail privatised (Jharkhand); healthy momentum (AP; Ilios brewery leased May-2025)', 'Growth; contract brewing in Jharkhand'],
      ['Bihar', 'Prohibition since 2016; brewery closed May-2022; BIADA cancelled the land lease (Dec-2022), amnesty applied Dec-2025', `PP&E ₹${n1(FY26.ppeBihar)} cr; plan for non-alcoholic beverages`],
      ['22 states', 'Price increases of 2.5-3% implemented by end-July 2026', 'Half of the war cost recovered in Q1 through pricing and productivity'],
    ], source: 'Q1FY27 call (5-Aug-2026); Karnataka excise coverage (Jun-2026); Business Standard (8-Jan-2025); FY26 results note 4; Board\'s report FY26; Sahi (2-Sep-2026)' } },
    { p: '**Route to market.** In states with a government corporation (Telangana is one) UBL sells to the corporation, which sets the base price and pays on its own schedule, so receivables pile up when state finances are tight (the Board\'s report blames FY26 short-term borrowing on "delayed collections from state government corporations"). In open-market states it sells through distributors and retailers and competes on trade terms and coolers (50,000 placed). It now clears retailers\' claims in 20 days in Karnataka and Maharashtra (six months before) and cut channel stock 20% in Q1FY27 so beer is fresher. **Contract brewers** let UBL serve fast-growing states without building plants; eight were added in two years (CMD coverage), but they lower reported revenue per case and margin.' },
    { callout: '**So what:** the state map explains most of UBL\'s volatility. A reform (Karnataka) can add a third to a state\'s volume within a quarter; a price freeze (Telangana) or a trade-terms war (Haryana) can make a state loss-making. UBL is right to price for profit, but it means share and volume will lag the category in some states. We do not model new state reforms beyond those in force by 30-Sep-2026.' },
  ],
};

const ops = {
  id: 'operations', nav: 'Weather, inputs & capacity', kicker: 'Operations', title: 'Weather, inputs and capacity: a good summer and a war-cost shock in the same quarter; ₹500 cr a year of capex rebuilds the network around own breweries plus contract brewers',
  blocks: [
    { p: `**Weather.** Beer is a summer drink: Q1 volume (63-69 mn cases) is 25-40% above the other quarters and Q1 is >35% of annual EBITDA (Equirus). A wet or early monsoon hurts (Q2FY26 volume −3%, revenue −3%); a hot summer helps (Q1FY27 industry +13%), though management says reforms, not heat, explain most of this year's growth. **Inputs.** Barley malt, glass bottles (new and returned), aluminium cans, crowns, cartons and freight. Glass and aluminium are 40-50% of cost of goods (JPMorgan). In Q1FY27 the Middle East war raised packaging, logistics and currency costs by ~300bp of gross margin; UBL recovered over ₹50 cr through pricing and productivity and sees ₹350-400 cr of cost for FY27. **Capacity.** FY26 capex was ₹${n0(FY26.capex)} cr; FY27 adds the UP greenfield, the Telangana can line (commissioned) and a ₹110 cr high-speed line at Ellora (40,000 cans an hour, Sep/Oct-2026), and continued cooler placement. Plants closed: Mangaluru (Jun-2025), Punjab (Q1FY27); leased: Ilios (AP). We could not retrieve the count of own breweries or total capacity (annual report not readable).` },
    { pair: [
      { type: 'line', title: 'Revenue per case by quarter: ₹416-453; Q4FY26 fell 6% on contract-brewed volume', unit: '₹ per case (net sales ÷ volume)', x: SQ.map(q => q.q), series: [{ name: 'Revenue per case', values: SQ.map(q => q.realisation), fmt: 'num' }], labels: 'all', min: 380, max: 470, source: 'Equirus (company data); Q1FY27 derived' },
      { type: 'column', title: 'Capex: ₹148-160 cr a year in FY22-24, ₹511 cr in FY26; we model ₹450-500 cr', unit: '₹ crore', x: [...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], ...YRS], series: [{ name: 'Capex', values: [...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => A.capex[X.ix(y)]), ...F.capex], fmt: 'num' }], labels: 'all', source: 'Screener.in cash flow; GAM estimates' },
    ] },
  ],
};

const parent = {
  id: 'parent', nav: 'Heineken, control & governance history', kicker: 'The parent', title: `The parent: Heineken owns ${OW.heinekenGroup}% and controls UBL; Vijay Mallya still holds ${OW.detail[3][1]}% (pledged, dividends frozen); a ₹751.83 cr cartel penalty awaits the Supreme Court`,
  blocks: [
    { p: `**Ownership and control.** Heineken entered as a co-promoter in 2008 (it inherited Scottish & Newcastle's stake) and took control in June 2021 by buying the ~15% Mallya-linked stake sold through the debt-recovery process, reaching 61.5%. At Jun-2026 it held ${OW.heinekenGroup}% through Scottish & Newcastle India (34.04%), Heineken International B.V. (24.27%) and Heineken UK (3.21%). The rest of the 70.83% promoter group is **Vijay Mallya (8.08%, 98% pledged)** and Kamsco Industries (1.24%, 70% pledged); dividends on these shares are withheld under tribunal orders (₹${n1(FY26.withheldDividend)} cr). As controlling shareholder Heineken shapes the board and management and supplies brands (Heineken, Heineken Silver, Amstel), recipes and procurement. **Royalties:** UBL pays royalties to Heineken Brouwerijen and Amstel Brouwerij (₹36 cr and ₹11 cr in the related-party disclosure for the half-year to Mar-2025, read through a search index); we could not retrieve FY26 totals. As premium Heineken brands grow, so do royalty payments. **Competition law:** in Sep-2021 the CCI found UBL, Carlsberg India and the brewers' association ran a cartel in beer sales from 2009 to Oct-2018 (AB InBev, which reported it, got full leniency); UBL was fined ₹751.83 cr after a 40% leniency reduction. The NCLAT dismissed UBL's appeal (Dec-2022); the Supreme Court stayed recovery (Feb-2023) on a further deposit. UBL has deposited ₹${n0(FY26.cciDeposit)} cr and provides nothing; the auditor flags it as an emphasis of matter. If UBL lost, the unpaid ₹572 cr would be ~1.9% of the market value (₹22 a share), plus any interest.` },
    { callout: `**What it means for minorities:** a global parent with every reason to build the business (India is a rare large, under-penetrated beer market), and a much cleaner company than in the UB era. The costs: royalties and transfer prices set by the parent, a ~64% payout kept even as UBL borrows, an open cartel case, and the legacy Mallya stake. Heineken has not said it will buy the rest; we assign no takeover value.` },
  ],
};

module.exports = { premium, states, ops, parent };
