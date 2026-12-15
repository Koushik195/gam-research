// Adani Green report, part 3: operations (CUF, mix, realisation, EBITDA per unit), growth (capacity vs guidance,
// capex per MW, storage, AESL contracting, funding) and the moat.
const X = require('./ADANIGREEN.ctx');
const { C, D, SA, Q1, F, bld, n0, n1, n2, PB } = X;
const yr = f => SA.find(a => a.fy === f), fy = ['FY24', 'FY25', 'FY26'], O = C.ops;

const operations = {
  id: 'operations', nav: 'Operations', kicker: 'Operations', title: 'Plants run at 95-99.5% availability, but more merchant power and curtailment pulled EBITDA per unit from ₹3.31 to ₹2.89',
  blocks: [
    { p: `Energy sold rose from ${n0(yr('FY24').salesMu)} MU in FY24 to ${n0(yr('FY26').salesMu)} MU in FY26 and ${n0(Q1.salesMu)} MU in Q1FY27 (+30% YoY). Per unit, though, the business has been earning less: revenue from power supply per kWh fell from ₹${n2(yr('FY24').revPerKwh)} (FY24) to ₹${n2(yr('FY25').revPerKwh)} (FY25) and ₹${n2(yr('FY26').revPerKwh)} (FY26), and EBITDA per kWh from ₹${n2(yr('FY24').ebitdaPerKwh)} to ₹${n2(yr('FY26').ebitdaPerKwh)}. Three reasons: (1) new Khavda capacity is contracted at ₹2.42-2.54, below the old portfolio; (2) merchant sales rose from 347 MU (FY24) to 8,995 MU (FY26), much of it infirm daytime solar at ~₹2.5; (3) curtailment at Khavda (5-7% of EBITDA). CUFs show the curtailment: hybrid CUF fell from ${yr('FY24').cufHybrid}% (FY24) to ${yr('FY26').cufHybrid}% (FY26) and wind from ${yr('FY24').cufWind}% to ${yr('FY26').cufWind}%; solar held at 24-25%. Q1FY27 (₹${n2(Q1.ebitdaPerKwh)}/kWh) was better, helped by the windy season.` },
    { pair: [
      { type: 'column', title: 'EBITDA per unit sold (company basis)', unit: '₹ per kWh', x: [...fy, 'Q1FY26', 'Q1FY27', ...F.years], series: [{ name: '₹/kWh', values: [...fy.map(f => yr(f).ebitdaPerKwh), 2.966, Q1.ebitdaPerKwh, ...bld.map(r => Math.round(r.epk * 1000) / 1000)], fmt: 'n2' }], labels: 'all', source: 'Company presentations (EBITDA from power supply ÷ MU); GAM estimates (power only, excl. storage)' },
      { type: 'stacked', title: 'Generation by contract type: merchant 2% → 24% in two years', unit: 'MU', x: fy, series: [{ name: 'Long-term PPA', values: fy.map(f => yr(f).ppaMu), fmt: 'num' }, { name: 'C&I', values: fy.map(f => yr(f).ciMu), fmt: 'num' }, { name: 'Merchant', values: fy.map(f => yr(f).merchantMu), fmt: 'num' }], labels: 'none', source: 'Q4FY26 presentation' },
    ] },
    { exhibit: { type: 'table', title: 'Operating scorecard', head: ['', 'FY24', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], rows: [
      ['Operating capacity, period end (MW)', '10,934', '14,243', '19,294', '15,816', '20,142'],
      ['Energy sold (MU)', n0(O.FY24.salesMu), n0(O.FY25.salesMu), n0(O.FY26.salesMu), n0(O['Q1FY26'].salesMu), n0(O['Q1FY27'].salesMu)],
      ['MU per average MW', n2(yr('FY24').muPerMw), n2(yr('FY25').muPerMw), n2(yr('FY26').muPerMw), '–', '–'],
      ['Revenue from power supply (₹ cr)', n0(O.FY24.powerRev), n0(O.FY25.powerRev), n0(O.FY26.powerRev), n0(O['Q1FY26'].powerRev), n0(O['Q1FY27'].powerRev)],
      ['EBITDA from power supply (₹ cr)', n0(O.FY24.powerEbitda), n0(O.FY25.powerEbitda), n0(O.FY26.powerEbitda), n0(O['Q1FY26'].powerEbitda), n0(O['Q1FY27'].powerEbitda)],
      ['EBITDA ÷ power revenue', '93.4%', '92.9%', '93.6%', '93.8%', '96.3%'],
      ['Cash profit (₹ cr)', n0(O.FY24.cashProfit), n0(O.FY25.cashProfit), n0(O.FY26.cashProfit), n0(O['Q1FY26'].cashProfit), n0(O['Q1FY27'].cashProfit)],
      ['CUF solar / wind / hybrid (%)', '24.5 / 29.4 / 40.7', 'n.a.', '24.0 / 26.6 / 35.2', 'n.a.', '25.3 / 44.4 / 49.0'],
    ], source: 'AR FY24; Q4FY26 and Q1FY27 presentations. n.a. = not extracted. The company\'s own "EBITDA %" uses a wider revenue base (Q1FY27 93.7%, Q1FY26 92.8%); the row above is simply EBITDA ÷ revenue from power supply.' } },
    { callout: '**So what:** the plants work; the price per unit is the issue. Our forecasts assume realisation keeps drifting down (₹3.05 / 2.98 / 2.93 per kWh in FY27-29E) as Khavda\'s ₹2.4-2.5 SECI capacity grows, partly offset by the end of curtailment and the move of merchant capacity to fixed AESL contracts.' },
  ],
};

const growth = {
  id: 'growth', nav: 'Growth plan & execution', kicker: 'Growth', title: '50 GW by 2030 needs ~7.7 GW a year; AGEL\'s best year so far was 5.1 GW. We model 5-5.5 GW',
  blocks: [
    { p: `${C.guidance.long} ${C.guidance.fy27} Execution record: capacity rose by ${n0(C.business.capacityHistory.FY24 - C.business.capacityHistory.FY23)} MW in FY24, ${n0(C.business.capacityHistory.FY25 - C.business.capacityHistory.FY24)} MW in FY25 and ${n0(C.business.capacityHistory.FY26 - C.business.capacityHistory.FY25)} MW in FY26, a record, and 848 MW in Q1FY27. In FY24 the target was raised from 45 GW to 50 GW by 2030; from 19.3 GW at Mar-26 that requires ~7.7 GW a year for four years, 50% more than the best year so far.` },
    { exhibit: { type: 'table', title: 'Our capacity and storage build', head: ['', 'FY26A', ...F.years], rows: [
      ['Renewable capacity added (MW)', '5,051', ...bld.map(r => n0(r.add))], ['Operating capacity, year end (MW)', '19,294', ...bld.map(r => n0(r.end))], ['Average operating capacity (MW)', '16,769', ...bld.map(r => n0(r.avg))],
      ['MU per average MW', '2.24', ...bld.map(r => n2(r.mpm))], ['Energy sold (MU)', '37,567', ...bld.map(r => n0(r.mu))], ['Realisation (₹/kWh)', '3.09', ...bld.map(r => n2(r.rpk))],
      ['Power revenue (₹ cr)', '11,602', ...bld.map(r => n0(r.pRev))], ['Power EBITDA (₹ cr, 93.5%)', '10,865', ...bld.map(r => n0(r.pE))],
      ['Battery storage earning, average (GWh)', '–', ...bld.map(r => r.gwh)], ['Storage EBITDA (₹ cr, ₹25 lakh per MWh)', '–', ...bld.map(r => n0(r.bessE))],
      { hl: true, cells: ['**Operating EBITDA, Screener basis (₹ cr)**', '**10,785**', ...F.ebitda.map(v => `**${n0(v)}**`)] },
      ['Capex (₹ cr)', '26,097', ...F.capex.map(n0)],
    ], source: 'Company presentations; GAM estimates. Average capacity = opening + 45% of the year\'s additions. Screener EBITDA = power + storage EBITDA − ₹100 cr bridge.' } },
    { p: `**Capex per MW.** FY26 capex of ₹30,365 cr (company) bought 5,051 MW of commissioned capacity plus work in progress for FY27 (CWIP rose ₹4,551 cr): roughly ₹5 cr per MW all-in, including Khavda infrastructure. Batteries cost ~₹1.5 cr per MWh and earn ₹25-30 lakh of EBITDA per MWh a year, a ~17-20% pre-tax EBITDA yield; renewables earn ~₹0.6-0.7 cr of EBITDA per ₹4-5 cr MW, ~13-14%. **Funding** (q1ppt): construction facilities in place for ~5 GW of renewables and ~2 GWh of storage, US$3.4 bn of restricted-group bonds, US$1.5 bn of non-fund-based lines, and the promoters' US$1.125 bn of warrant money for equity. ${C.guidance.aesl}` },
    { callout: `**Our view:** AGEL has proved it can build ~5 GW a year; we assume 5.0 / 5.0 / 5.5 GW (${n0(bld[2].end)} MW by FY29E against Jefferies' 37.3 GW) and ~15 GWh of storage earning on average in FY29E. The AESL contracts are the open question: they remove merchant-price risk, but at undisclosed tariffs set between two companies with the same controlling shareholder. Bernstein cut FY27E EBITDA ~10% for them; JM 3-5%.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Scale, land and group access are real advantages; pricing power is not',
  blocks: [
    { p: D.moat },
    { verdicts: [
      ['Scale', 'Strong', 'Largest operating fleet (20.1 GW) and the 30 GW Khavda site; lowest-cost procurement in India', 'Wins auctions others cannot at ₹2.4-2.5/kWh'],
      ['Operations', 'Strong', 'Availability 99.5% solar, 95.3% wind, 98.8% hybrid (Q1FY27); analytics-led O&M', 'Every point of availability goes straight to EBITDA'],
      ['Grid access', 'Mixed', 'Group transmission arm (AESL) builds evacuation, but Khavda is curtailed until end-CY2026', 'A shared group bottleneck'],
      ['Pricing', 'None', 'Tariffs set in competitive auctions; merchant at market prices', 'Returns depend on cost and capital, not price'],
      ['Cost of capital', 'Weaker than peers', 'Group events (2023, 2024) raised funding costs; investment-grade only at the restricted-group level', 'A higher hurdle than NTPC Green or Tata Power'],
    ], head: ['Advantage', 'Verdict', 'Evidence', 'So what'], title: 'Competitive scorecard', source: 'Q1FY27 presentation and call; GAM Research' },
  ],
};

module.exports = { operations, growth, moat };
