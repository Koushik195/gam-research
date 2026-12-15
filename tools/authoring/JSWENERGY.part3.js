// JSW Energy report, part 3: operations (PLF, CUF, realisation, EBITDA per unit, entity EBITDA), growth (capacity vs
// plan, capex per MW, storage, funding) and the moat.
const X = require('./JSWENERGY.ctx');
const { C, D, SA, Q1, Q0, F, T, H, W, O, n0, n1, n2 } = X;
const yr = f => SA.find(a => a.fy === f), fy = ['FY23', 'FY24', 'FY25', 'FY26'];

const operations = {
  id: 'operations', nav: 'Operations', kicker: 'Operations', title: 'Mahanadi lifted thermal EBITDA per unit from ₹1.12 to ₹1.69; renewables earn ~₹2.5 but depend on wind, sun and snow',
  blocks: [
    { p: `Thermal generation rose from ${n0(yr('FY25').thermalMu)} MU (FY25) to ${n0(yr('FY26').thermalMu)} MU (FY26), almost all from JSW Mahanadi, which ran at a 78% PLF (95% deemed) and earned ₹3,343 cr of EBITDA (incl. other income), up from ₹195 cr for the 25 days it was owned in FY25. That lifted thermal EBITDA per kWh from ₹${n2(yr('FY25').thermalEbitdaPerKwh)} to ₹${n2(yr('FY26').thermalEbitdaPerKwh)}. Renewable generation rose from ${n0(yr('FY25').reMu)} MU to ${n0(yr('FY26').reMu)} MU with O2 Power's first year; hydro ran at a 48% CUF, wind 25%, solar 21%. In Q1FY27 thermal output fell 6% (a 17-day evacuation outage at Mahanadi cost ~184 MU; Utkal moved from merchant sales to a long-term PPA) and long-term PLF dropped to 63% from 79%; hydro output fell 26% on weak snowfall, while solar rose 29% and wind 3%. Renewable EBITDA still rose 23% on new capacity.` },
    { pair: [
      { type: 'column', title: 'Net generation by segment', unit: 'MU', x: [...fy, 'Q1FY26', 'Q1FY27'], series: [{ name: 'Thermal', values: [...fy.map(f => yr(f).thermalMu), Q0.thermalMu, Q1.thermalMu], fmt: 'num' }, { name: 'Renewables incl. hydro', values: [...fy.map(f => yr(f).reMu), Q0.reMu, Q1.reMu], fmt: 'num' }], labels: 'none', source: 'Company presentations' },
      { type: 'column', title: 'Segment EBITDA per kWh', unit: '₹ per kWh (EBITDA before other income ÷ net generation)', x: [...fy, 'Q1FY26', 'Q1FY27'], series: [{ name: 'Thermal', values: [...fy.map(f => yr(f).thermalEbitdaPerKwh), Q0.thermalEbitdaPerKwh, Q1.thermalEbitdaPerKwh], fmt: 'n2' }, { name: 'Renewables', values: [...fy.map(f => yr(f).reEbitdaPerKwh), Q0.reEbitdaPerKwh, Q1.reEbitdaPerKwh], fmt: 'n2' }], labels: 'all', source: 'Company segment data; GAM calculation' },
    ] },
    { exhibit: { type: 'table', title: 'EBITDA by operating company (incl. other income, ₹ crore)', head: ['Entity', 'What it owns', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], wide: [1], rows: [
      ['JSW Energy (standalone)', 'Ratnagiri, Vijayanagar, Nandyal; treasury', '1,887', '1,957', '443', '500'], ['Barmer Lignite / Raj WestPower', 'Barmer 1,080 MW', '822', '667', '170', '171'],
      ['Utkal', '700 MW Odisha', '258', '644', '264', '227'], ['JSW Mahanadi', '1,800 MW Chhattisgarh', '195', '3,343', '867', '728'],
      ['JSW Hydro', 'Karcham Wangtoo, Baspa', '1,064', '942', '315', '235'], ['Kutehr', '240 MW hydro', '–', '135', '–', '185'],
      ['Mytrah', '1,753 MW wind/solar', '1,340', '1,620', '519', '387'], ['O2 Power', 'Renewable platform (acquired Apr-2025)', '–', '1,026', '219', '308'],
      ['JSW RE Vijayanagar, SECI IX, SECI X', 'New wind/solar', '685', '1,349', '315', '380'], ['JPTL', 'Transmission line', '61', '42', '11', '10'],
      { hl: true, cells: ['**Consolidated (company)**', '', '**6,115**', '**11,041**', '–', '**3,103**'] },
    ], source: 'Corporate presentation (May-2026) and Q1FY27 presentation (entity tables). Includes other income; does not sum exactly to the consolidated total (eliminations, others).' } },
    { callout: '**So what:** two assets carry the thermal business: Mahanadi (₹3,343 cr) and Ratnagiri/Vijayanagar in the standalone company (₹1,957 cr). A forced outage at Mahanadi, as in Q1FY27, is visible at group level. In renewables the swing factor is hydrology: Karcham Wangtoo and Baspa earned ₹1,064 cr in FY25 and ₹942 cr in FY26, and Q1FY27 was 25% lower than a year earlier.' },
  ],
};

const growth = {
  id: 'growth', nav: 'Growth plan & execution', kicker: 'Growth', title: '30 GW by 2030 needs ~4 GW a year; the best organic year so far was ~1.3 GW. We model 2.85-3.5 GW',
  blocks: [
    { p: `Strategy 3.0 (2025) targets 30 GW of generation and 40 GWh of storage by 2030, FY30 EBITDA of 2.7-3.0x FY25's proforma ₹8,858 cr (₹24,000-26,600 cr) and ~₹1.3 lakh cr of capex over FY26-30, with net debt/EBITDA around 5x. Locked-in capacity (operating, under construction and contracted) is ~28.4 GW, and 29.6 GWh of storage. FY27 guidance: ~3 GW of additions and ₹20,000 cr of capex; FY28 "in the same range" (q1call). The record so far: FY26 organic additions were ~1.25 GW (the company's 1.1 GW by Jul-2026 was "87% of FY26"); capacity growth since 2021 came mostly from acquisitions.` },
    { exhibit: { type: 'table', title: 'Our capacity and generation build', head: ['', 'FY26A', ...F.years], rows: [
      ['Wind/solar/hybrid added (MW)', '~1,250 organic', ...W.addMw.map(n0)], ['Wind/solar/hybrid at year end (MW)', '6,165', ...W.endMw.map(n0)],
      ['MU per average MW', '2.10', ...W.muPerMw.map(n2)], ['Wind/solar/hybrid generation (MU)', '11,873', ...W.mu.map(n0)], ['Realisation (₹/kWh)', '3.74', ...W.revPerKwh.map(n2)],
      ['Hydro generation (MU)', '6,344', ...H.mu.map(n0)], ['Thermal generation (MU)', '33,060', ...T.mu.map(n0)], ['  of which Mahanadi unit 4 + Maruti', '–', ...T.mu.map((m, i) => n0(T.u4Mu[i] + T.marutiMu[i]))],
      ['Thermal EBITDA per kWh (₹)', '1.69', ...T.ebitdaPerKwh.map(n2)], ['Storage operating, average (GWh)', '–', ...O.bessGwhAvg.map(String)],
      { hl: true, cells: ['**Operating EBITDA, Screener basis (₹ cr)**', '**10,068**', ...F.ebitda.map(v => `**${n0(v)}**`)] },
      ['Capex (₹ cr)', '10,310', ...F.capex.map(n0)],
    ], source: 'Company presentations; GAM estimates. Average capacity = opening + half the year\'s additions.' } },
    { p: '**Capex per MW and returns.** New wind/solar/hybrid capacity costs ~₹5-5.5 cr per MW all-in and earns ~₹0.6-0.65 cr of EBITDA a year at today\'s tariffs (~₹3-3.5/kWh, CUF ~25%): a ~12% pre-tax return on capital, before interest at ~8.4% on the 75-80% that is borrowed. Brownfield thermal is cheaper: Mahanadi unit 4 costs 25-30% less than a greenfield unit (management). Pumped storage costs ~₹5 cr per MW and earns a fixed ₹77-85 lakh per MW a year (~15-17% of cost; "high-teen" equity IRRs). **Funding FY27:** ~₹7,000 cr of fresh equity and JSW Steel share sales plus operating cash fund ~₹12,000-12,500 cr; ~₹7,500 cr comes from new debt (q1call).' },
    { callout: `**Our view:** we model ${n0(W.addMw[0])} / ${n0(W.addMw[1])} / ${n0(W.addMw[2])} MW of wind/solar/hybrid additions in FY27-29E (${n1((W.endMw[2] + 1781 + 6558) / 1000)} GW in total by FY29E), Mahanadi unit 4 from mid-FY28 and Maruti from FY28. That is below the 30 GW plan, which needs ~4 GW a year from here, and below MOFSL (~4 GW in FY28), but well above what JSW Energy has built organically in any year so far. Pumped storage (from FY30) and Salboni (FY30-32) are beyond our forecast years; they are in our capex and net debt but not in our EBITDA. The street pays for them through higher multiples (12-15x for renewables); the house rule does not.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Contracts, a cheap-asset buying record and group support are real advantages; pricing power is not',
  blocks: [
    { p: D.moat },
    { verdicts: [
      ['Contracted cash flows', 'Strong', '96% of capacity tied up long-term; ~17-year remaining PPA life; open capacity <4%', 'Revenue is predictable; upside from merchant prices is small'],
      ['Buying assets', 'Strong', 'Mahanadi and Utkal bought out of insolvency at ~₹4.5 cr/MW and ~₹3.9 cr/MW (incl. completion) vs ₹8-9 cr for new coal', 'The best returns in the portfolio'],
      ['Diversity of fuel', 'Good', 'Coal, lignite, hydro, wind, solar and storage', 'Smooths hydrology and wind seasons; firm power for buyers'],
      ['Building renewables', 'Mixed', 'FY26 organic additions ~1.25 GW vs plans; 1.1 GW done by Jul-2026', 'Execution, not demand, limits growth'],
      ['Cost of capital', 'Good for a private generator', 'AA ratings; 8.36% average cost of debt; promoters putting in equity at ₹525', 'Better than most private peers, above NTPC and Power Grid'],
      ['Pricing', 'None', 'Tariffs set in auctions or by regulators', 'Returns depend on cost and capital, not price'],
    ], head: ['Advantage', 'Verdict', 'Evidence', 'So what'], title: 'Competitive scorecard', source: 'Company presentations; Q1FY27 call; GAM Research' },
  ],
};

module.exports = { operations, growth, moat };
