// Hindustan Copper report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./HINDCOPPER.ctx');
const { C, D, SA, SQ, n0, n1, pc } = X;
const Y = C.fy26, I = D.industry, PR = C.profile;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What HCL does: mines ~3.7 Mt of ore a year and sells ~27,000 t of copper in concentrate',
  blocks: [
    { p: `Hindustan Copper is India's only copper miner. In FY26 it mined ${n1(Y.oreMt)} Mt of ore (Malanjkhand ${n1(Y.units.oreMt.MCP)} Mt, Khetri ${n1(Y.units.oreMt.KCC)} Mt, Jharkhand ${n1(Y.units.oreMt.ICC)} Mt), crushed and floated it into a concentrate holding 17-26% copper, and sold ${n0(Y.micSalesT)} t of contained copper ("metal in concentrate", MIC) for ₹${n0(Y.micSalesValue)} cr, ~₹${n1(Y.realisationRsT / 1e5)} lakh a tonne. The buyers are India's custom smelters (Hindalco's Birla Copper, Vedanta's Sterlite Copper, Adani's Kutch Copper), which pay against letters of credit or in advance; ₹${n0(Y.exportsConcentrate)} cr (${n0(Y.exportMicT)} t) was exported. HCL no longer smelts: its Ghatsila and Dahej smelters and refineries were suspended in 2019 because selling concentrate pays better. The Taloja rod plant converts other companies' copper for a fee (${n0(Y.ccrTollingT)} t in FY26, ₹${n1(Y.services)} cr of income). The Government owned 66.14% at Jun-2026.` },
    { exhibit: { type: 'table', title: 'The units', head: ['Unit', 'What it is and does'], wide: [1], rows: PR.units, source: PR.src } },
    { exhibit: { type: 'table', title: 'FY26 in numbers (standalone, ₹ crore)', head: ['Line', 'FY26', 'Share of revenue', 'Comment'], wide: [3], rows: [
      ['Copper concentrate (MIC) sales', n0(Y.micSalesValue), `${Math.round(Y.micSalesValue / Y.revenue * 100)}%`, `${n0(Y.micSalesT)} t at ₹${n1(Y.realisationRsT / 1e5)} lakh/t`],
      ['Job work, scrap, penalties and other', n0(Y.revenue - Y.micSalesValue), `${Math.round((Y.revenue - Y.micSalesValue) / Y.revenue * 100)}%`, 'Rod tolling ₹9.5 cr; liquidated damages from contractors ₹9.2 cr'],
      { hl: true, cells: ['**Revenue from operations**', `**${n0(Y.revenue)}**`, '**100%**', ''] },
      ['Royalty, cess and decretal amounts', n0(Y.royaltyCess), `${Math.round(Y.royaltyCess / Y.revenue * 100)}%`, 'Royalty on contained copper at LME, DMF, NMET'],
      ['Contract mining and processing', n0(Y.contractJobs), `${Math.round(Y.contractJobs / Y.revenue * 100)}%`, 'Underground mining and development by contractors'],
      ['Employees', n0(Y.employeeCost), `${Math.round(Y.employeeCost / Y.revenue * 100)}%`, `${n0(PR.employees)} people; gratuity and leave ₹71 cr (₹18 cr in FY25)`],
      ['Power, fuel and water; stores', n0(Y.powerFuelWater + Y.stores), `${Math.round((Y.powerFuelWater + Y.stores) / Y.revenue * 100)}%`, 'Pumping and ventilation in deep mines'],
      { hl: true, cells: ['**EBITDA (Screener, before other income)**', `**${n0(Y.ebitdaScreener)}**`, `**${Math.round(Y.ebitdaScreener / Y.revenue * 100)}%**`, `Company "EBITDA" incl. other income ₹${n0(Y.ebitdaCompany)} cr`] },
    ], source: 'AR FY26 notes 32, 36 and 39, note 34 quantity table, Board\'s report; Screener.in' } },
    { callout: '**The model in one line:** EBITDA ≈ copper sold × (LME × rupee × the share of LME the smelter pays − ~9% royalty − a cash cost of ~₹4.9 lakh a tonne). At FY26 volume, each $1,000 on the LME is worth roughly ₹230 cr of EBITDA, about 15% of FY26. The rupee works the same way. Volume and cost are what HCL controls; price is what has driven it.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: from loss-making smelter operator to concentrate seller, with the Government selling down',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and turning points', head: ['When', 'What happened'], wide: [1], rows: C.history, source: C.historySrc } },
    { bullets: [
      '**Concentrate, not cathode (2019 onward):** with old, small smelters and no scale, HCL lost money converting its own ore into copper. Since it stopped, every tonne is sold as concentrate at LME-linked prices, which is why revenue is simple to model and why HCL gains when smelters compete for concentrate.',
      '**Share count:** the Apr-2021 QIP added 4.18 cr shares (₹500 cr), taking the count to 96.70 cr; nothing since. The Government sold 6.62% in 2021 and up to 6% more in Aug-2026 (floor ₹514, ~10% below the market). The 23-Sep-2026 AGM was asked to approve a QIP of up to 9.70 cr new shares, which would dilute EPS by up to ~9%; it is not in our numbers.',
      '**Rakha and the MDO model:** Rakha (Jharkhand) is being reopened by JSW\'s South West Mining as mine developer and operator for 30 years; it invests ~₹2,600-2,700 cr and pays HCL 12.5% of revenue. It helps volume from FY28-29 at little risk to HCL, but most of the profit goes to the operator.',
      '**FY26 one-off:** a ₹95.75 cr provision for a new post-retirement medical scheme (Q3FY26) is shown as an exceptional item; Screener nets it into other income.',
    ] },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: a record copper price, a world short of concentrate, and an India that imports almost all its copper',
  blocks: [
    { p: `${I.prices} ${I.forecasts}` },
    { p: `${I.concentrate} ${I.india}` },
    { pair: [
      { type: 'line', title: 'LME copper by quarter: up 40% in a year', unit: 'US$ per tonne (quarterly average)', x: SQ.map(q => q.q), series: [{ name: 'LME copper', values: SQ.map(q => q.lmeUsd), fmt: 'num' }], labels: 'all', source: 'World Bank Pink Sheet (May and Sep-2026)' },
      { type: 'hbar', title: 'Where copper prices are expected to go (2027, US$/t)', unit: 'US$ per tonne', x: ['World Bank (Apr-26, 2027)', 'Cochilco (Aug-26, 2027)', 'GAM FY28E', 'Anand Rathi FY28E', 'LME 3M on 30-Sep-26'], series: [{ name: 'Copper', values: [11000, 11244, X.BL.lmeUsd[1], 12800, 14416], fmt: 'num' }], labels: 'all', highlight: 'GAM FY28E', source: 'World Bank CMO (Apr-2026); Cochilco via ScrapMonster (19-Aug-2026); Anand Rathi (17-Aug-2026); LME' },
    ] },
    { callout: '**So what:** HCL is selling into the best copper market in decades: high prices and concentrate so scarce that smelters pay miners a bonus (negative treatment charges). Both are cyclical. Mine supply is expected to grow ~4% in 2027 (Cochilco) as Grasberg, Kamoa-Kakula and Chile recover, and forecasters expect prices to fall. India\'s demand growth is real, but HCL\'s ~27,000 t is ~4% of what Indian smelters need; local demand does not set its price.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: the copper boom reaches HCL in full, through price; the demand story does not add volume',
  blocks: [
    { exhibit: { type: 'table', title: 'Does the copper story reach HCL\'s numbers?', head: ['Tailwind', 'Reaches HCL?', 'Evidence'], wide: [2], rows: [
      ['Higher LME (electrification, AI data centres, supply disruption)', '**Yes, in full**', `Realisation ₹${n1(SA[0].realisationRsT / 1e5)} lakh/t (FY24) → ₹${n1(SA[2].realisationRsT / 1e5)} lakh/t (FY26); EBITDA/t ₹${n1(SA[0].ebitdaPerT / 1e5)} lakh → ₹${n1(SA[2].ebitdaPerT / 1e5)} lakh`],
      ['Concentrate shortage (negative TC/RCs)', '**Yes, for now**', 'Sold at LME less TC/RC on spot terms; TC/RC negative for "8-10 months" by Sep-2025 (management), −26 to −30 c/lb in Q1FY27'],
      ['Weaker rupee', '**Yes**', 'Priced in dollars, costs in rupees; rupee −9.9% in FY26, −10.6% YoY in Q1FY27'],
      ['Indian copper demand (doubling by 2030)', '**Not directly**', 'HCL supplies ~4% of Indian smelter feed; price is set globally'],
      ['Critical-minerals policy push', '**Partly**', 'Faster forest and environment clearances (Rakha, Kendadih, 2025); new blocks (Baghwari-Khirkhori); but also OFS sales'],
      ['Volume growth (12.2 Mtpa plan)', '**Not yet**', `MIC sold ${n0(SA[0].micSalesT)} t (FY24), ${n0(SA[1].micSalesT)} t (FY25), ${n0(SA[2].micSalesT)} t (FY26)`],
    ], source: 'AR FY25-26; analyst meet (18-Sep-2025); Anand Rathi (17-Aug-2026); Hindalco research file (TC/RC); RBI annual report summary (rupee)' } },
    { callout: `**Verdict:** the tailwind reaches HCL fully, but as price. That is the most cyclical way to benefit. Our forecasts let ~${Math.round((1 - X.BL.lmeUsd[1] / 14416) * 100)}% of today's LME fade away by FY28E and give HCL the volume growth it has guided for FY27 (a little less) and modest growth after; EBITDA is ${pc((X.F.ebitda[1] / X.A.ebitda[X.b] - 1) * 100)} above FY26 in FY28E.` },
  ],
};

module.exports = { business, history, industry, tailwind };
