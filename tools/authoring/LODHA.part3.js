// Lodha Developers report, part B-3: industry, tailwind test, Palava land and data centres.
const X = require('./LODHA.ctx');
const { C, D, n0, n1, n2, sh, price, NAV, NAV_BEAR, NAV_BULL, NAV_STREETLAND, NAV_NOLAND, part, N, BASE, EMK } = X;
const I = D.industry, S = C.snapshot, q1 = C.q1fy27, G = C.guidance, H = C.history6y, RC = q1.rentCo, cr = v => v * 100, ps = v => v / sh;
const dcNav = part(NAV, 'dcSell') + part(NAV, 'dcBal'), landNav = dcNav + part(NAV, 'palava'), EN = EMK.nav, emkLand = EN.landBank600msf + EN.dcLand;

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Housing: sales value still rising, units falling, and large builders taking share',
  blocks: [
    { p: `Homes worth about ₹${n0(cr(I.topSixCitiesSalesBn))} cr were sold in India's six largest cities in 2025 (Anarock, as cited by the company). Lodha's ₹${n0(cr(H.preSalesBn[5]))} cr is about ${S.marketSharePct}% of that. The upcycle that began in 2021 has changed shape: in 2025 the number of homes sold fell while the value rose, because builders launched costlier homes. Homes priced above ₹1.5 crore were 9% of launches in 2020 and 42% in 2025.` },
    { exhibit: { type: 'table', title: 'The market Lodha sells into', head: ['Measure', 'Figure', 'Source'], wide: [1], rows: [
      ['Primary home sales, top six cities, 2025', `₹${n0(cr(I.topSixCitiesSalesBn))} cr`, 'Anarock, in the Q1FY27 presentation (p.24)'],
      ['Homes sold in MMR by area, FY26', 'Navi Mumbai ₹53,000 cr; south-central Mumbai ₹35,500 cr; eastern suburbs ₹27,000 cr; western suburbs ₹15,000 cr', 'Registration data, Q1FY27 presentation (p.45)'],
      ['Homes sold in NCR', '₹1,35,500 cr', 'PropEquity, Q1FY27 presentation (p.48)'],
      ['Share of launches priced above ₹1.5 crore', '9% of units in 2020; 42% in 2025', 'Anarock / PropEquity, Q1FY27 presentation (p.50)'],
      ['Branded developers\' share of MMR sales', 'Under 30% now, under 20% five years ago; management expects 40-45% by 2030', 'Q1FY27 call'],
      ['Construction cost', 'Up 12.3% from April 2022 to June 2026, under 3% a year. Labour is 37% of cost and rose 26.6%', 'Q1FY27 presentation (p.54)'],
    ], source: 'Company presentation and call, citing the agencies named. We did not read the agencies\' own reports' } },
    { h: 'How the industry works' },
    { bullets: [
      '**Buyers fund construction.** Homes are sold before they are built and paid for in stages, so a builder with a trusted name needs little debt. Since the 2016 RERA law most of the money collected has to stay in the project\'s own bank account until it is spent on that project.',
      '**Land is the scarce input.** In Mumbai most new projects are redevelopments or joint developments with landowners. A builder who can be trusted to finish and to sell at a premium gets offered the land.',
      '**Trust concentrates the market.** After a decade of stalled projects, buyers pay more for large listed builders. That is the share gain shown above.',
      `**The cycle is long and sharp.** Home sales depend on incomes, mortgage rates and confidence. ${['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'][X.PB5.rows.filter(r => r.move < 0).length]} of the seven listed peers we track traded below their own five-year median price-to-book at 30 September 2026 (see the peer table in Valuation).`,
    ] },
    { p: `**Where the cycle stands.** Lodha's pre-sales grew ${n0((H.preSalesBn[5] / H.preSalesBn[4] - 1) * 100)}% in FY26 and ${q1.preSalesYoYPct}% in Q1FY27. Management blames the quarter on launches it held back during the Middle East conflict and kept its FY27 guidance of ₹${n0(cr(G.fy27PreSalesBn))} cr (+17%). It said prices rose about ${q1.priceGrowthPct}% and guides to ${G.priceGrowth}. That is modest price growth, not a boom. The second quarter, with guidance of ₹5,000 cr or more, will show whether the first was a pause or a slowdown.` },
    { callout: '**So what:** the industry tide still helps large builders, but it is no longer lifting everyone. Growth from here has to come from new cities and market share, which is what Lodha is attempting.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Industry', title: 'Tailwind test: how much of the growth is the market and how much is Lodha',
  blocks: [
    { exhibit: { type: 'table', title: 'What is pushing sales, and whether it lasts', head: ['Driver', 'Evidence', 'Ours or the market\'s?', 'Lasts?'], wide: [1], rows: [
      ['Buyers moving to branded builders', 'Branded share of MMR sales up from under 20% to under 30% in five years', 'Market, and Lodha is one of the largest names in MMR', 'Likely'],
      ['Costlier homes', 'Value up while units fell in 2025', 'Market', 'Uncertain: this is how upcycles mature'],
      ['New cities', 'Bengaluru from nil in FY22 to about ₹2,400 cr in FY26; NCR to start in FY27', 'Lodha', 'Likely, but each city starts small'],
      ['New projects signed', `₹${n0(cr(H.businessDevGdvBn[5]))} cr of sales value added in FY26 against ₹${n0(cr(H.businessDevGdvBn[4]))} cr in FY25`, 'Lodha', 'Management says it now has enough for five years and will add less'],
      ['Infrastructure around Palava', 'Navi Mumbai airport opened; the Airoli freeway and a bullet-train station are due (Q4FY26 call)', 'Government', 'Likely, with the usual delays'],
      ['Data-centre demand for land', `Price per acre from about ₹2.6 cr to ₹${n0(N.dcLastPriceCr)} cr in five years (Emkay; Q1FY27 call)`, 'Global', 'Unknown: this market is new and has few buyers'],
    ], source: 'Q4FY26 and Q1FY27 calls and presentations; Emkay Global (28-Jul-2026); GAM Research' } },
    { p: `**Our reading.** Lodha's pre-sales grew about 28% a year from FY21 to FY26. Its share of the top six cities is still only about 3.5%, so the market was never the constraint: the growth came from more projects, more locations and a repaired balance sheet. Management counts about ₹1.4 lakh crore of new projects added since the IPO. From here management guides to about 17% for FY27 and 20% profit growth to FY31. We forecast revenue from homes growing 14-15% a year, a little below guidance, because the market is no longer helping on volume.` },
    { callout: '**Verdict:** more company than market. The tailwinds that remain (share gain, Palava\'s roads and rail) are real but slow. The one fast tailwind, data centres, is the one Lodha controls least.' },
  ],
};

const land = {
  id: 'land', nav: 'Palava land and data centres', kicker: 'Land', title: 'Palava: 3,700 acres near Mumbai, and why they are both the prize and the hardest thing to value',
  blocks: [
    { p: `Lodha owns about ${n0(S.landAcresPalavaUpperThane)} acres at Palava and Upper Thane, in what it calls the extended eastern suburbs of Mumbai. Management calls it the largest land holding of any developer in a major Indian metro. Homes at Palava sell at about ₹11,000 a square foot of carpet area; Thane and Mulund sell above ₹25,000 and Airoli above ₹20,000 (Q4FY26 call). Management's case is that new roads and rail will close part of that gap and lift margins on this land towards 50%.` },
    { h: 'The data-centre park' },
    { exhibit: { type: 'table', title: 'The 660-acre data-centre park at Palava', head: ['Part', 'Acres', 'Status'], wide: [2], rows: [
      ['Sold', `${S.dcAcresSold}`, 'Buyers so far: AWS, STT and, in June 2026, Digital Edge India (a venture of Digital Edge and the National Investment and Infrastructure Fund)'],
      ['To be sold', `${S.dcAcresToSell}`, `Management expects about 150 acres to sell over 3-4 years at about ₹${N.dcPriceCr} cr an acre, about ₹9,000 cr in all`],
      ['For Lodha\'s own shells', '90', `Plan: a 1 GW "powered shell" (the building and power connection, leased to an operator who fits it out), costing ₹10,000-11,000 cr in 2026 prices, largely paid for by the land sales. Target rent ₹${n0(cr(RC.dcRentalBn))} cr a year by FY32`],
      ['Kept for expansion', `${S.dcAcresBalance}`, 'No stated plan or price'],
    ], source: 'Q1FY27 presentation (pp.5, 31) and call; Q4FY26 call' } },
    { pair: [
      { type: 'column', title: 'Price of data-centre land at Palava', unit: '₹ crore per acre', x: ['About 2021', '2025 deal', 'June 2026 deal', 'Management expectation'], series: [{ name: '₹ cr / acre', values: [2.6, N.dcPrevPriceCr, N.dcLastPriceCr, N.dcPriceCr], fmt: 'num' }], labels: 'all', source: 'Emkay Global (28-Jul-2026) for the 2021 figure; Q4FY26 and Q1FY27 calls. The last bar is a forecast by management, not a transaction' },
      { type: 'column', title: 'Rent: small today, with a large plan', unit: 'Annual rental income (₹ crore)', x: ['FY26', 'June 2026 run-rate', 'FY32 target'], series: [{ name: 'Rent', values: [cr(C.fy26.mgmtCashFlowBn.rentCoIncome), cr(q1.annuityExitRunRateBn), cr(RC.fy32RentalTargetBn)], fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations. The FY32 figure is a management target: ₹2,000 cr of it is from data-centre shells not yet built' },
    ] },
    { p: `**What we know and what we do not.** We know three operators have bought land, that the last price was about ₹${n0(N.dcLastPriceCr)} cr an acre, and that the land sits in the books at a small fraction of that (about ₹600 cr of profit after tax on roughly ₹1,050 cr of land revenue in Q1FY27). We do not know how deep demand is at ₹${N.dcPriceCr} cr: three buyers in five years is a thin market. We also do not know who will lease the shells. Management says a powered shell at Palava costs about 30% of one in the US or Europe. No tenant has been announced.` },
    { h: 'How much of the value is land' },
    { exhibit: { type: 'table', title: 'Land in our NAV and in a broker\'s', head: ['', 'GAM NAV (₹ cr)', '₹ / share', 'Emkay NAV (₹ cr)', '₹ / share'], rows: [
      ['Data-centre land', n0(dcNav), n0(ps(dcNav)), n0(EN.dcLand), n0(EN.dcLand / 99.89)],
      ['Other Palava / Upper Thane land', n0(part(NAV, 'palava')), n0(ps(part(NAV, 'palava'))), n0(EN.landBank600msf), n0(EN.landBank600msf / 99.89)],
      { hl: true, cells: ['**Land, total**', `**${n0(landNav)}**`, `**${n0(ps(landNav))}**`, `**${n0(emkLand)}**`, `**${n0(emkLand / 99.89)}**`] },
      ['Share of that NAV', `${n0(landNav / NAV.nav * 100)}%`, '', `${n0(emkLand / EN.nav * 100)}%`, ''],
    ], source: 'GAM Research; Emkay Global result update, 28-Jul-2026 (NAV of ₹1,159 a share)' } },
    { p: `**Why the two differ.** Emkay puts ₹53,138 cr on the 600 million square feet of land bank. We value the same land by the homes Lodha can actually build on it: about ₹${n0(N.palavaHomesRunRate)} cr of sales a year now, growing ${BASE.palG}% a year, at a ${BASE.palM}% margin, starting after the five-year plan and discounted at ${BASE.r}%. Set 600 million square feet against that pace and the land lasts for generations; land that will be built on in 2050 is worth little today. If Emkay's land value is right our NAV would be ₹${n0(NAV_STREETLAND.navPs)} a share instead of ₹${n0(NAV.navPs)}; with no value for land outside the 143 acres being sold it would be ₹${n0(NAV_NOLAND.navPs)}. That range is why we do not set the target on NAV.` },
    { callout: `**So what:** the land is real, paid for and well placed, and the data-centre deals prove part of it can be sold at prices nobody expected in 2021. But most of it has no price. A valuation that leans on it is a view on Mumbai land in the 2040s. We let the market's own multiple of book carry that judgement.` },
  ],
};
module.exports = { industry, tailwind, land };
