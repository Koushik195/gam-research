// Adani Green report, part 2: what it does, history and corporate actions, the industry.
const X = require('./ADANIGREEN.ctx');
const { C, D, SA, n0, n1, pxOn } = X;
const B = C.business, CJ = B.capacityMw['Jun-26'], yr = f => SA.find(a => a.fy === f);
const G26 = yr('FY26'), G24 = yr('FY24'), pctOf = (a, b) => Math.round(a / b * 100);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s largest renewable generator: 20.1 GW of solar, wind and hybrid plants, three-quarters on 25-year contracts',
  blocks: [
    { p: `Adani Green Energy (AGEL) builds, owns and operates solar and wind farms and sells the electricity. At 30-Jun-2026 it ran ${n0(CJ.total)} MW: ${n0(CJ.solar)} MW of solar (${pctOf(CJ.solar, CJ.total)}%), ${n0(CJ.wind)} MW of wind and ${n0(CJ.hybrid)} MW of solar-wind hybrids, plus 3,551 MWh of batteries (q1ppt). By capacity about 75% is sold under 25-year power purchase agreements (PPAs) at fixed tariffs to central agencies (SECI, NTPC, NHPC) and state distribution companies, and ~25% to commercial and industrial (C&I) buyers or on the power exchanges (merchant). It was carved out of Adani Enterprises and listed in Jun-2018; the promoters (the Adani family) own 62.4% and TotalEnergies ~17%.` },
    { exhibit: { type: 'table', title: 'The fleet by technology', head: ['', 'Mar-25 (MW)', 'Mar-26 (MW)', 'Jun-26 (MW)', 'FY26 CUF', 'Q1FY27 CUF', 'FY26 energy sold (MU)'], rows: [
      ['Solar', n0(B.capacityMw['Mar-25'].solar), n0(B.capacityMw['Mar-26'].solar), n0(CJ.solar), `${G26.cufSolar}%`, '25.3%', n0(G26.solarMu)],
      ['Wind', n0(B.capacityMw['Mar-25'].wind), n0(B.capacityMw['Mar-26'].wind), n0(CJ.wind), `${G26.cufWind}%`, '44.4%', n0(G26.windMu)],
      ['Hybrid (solar + wind)', n0(B.capacityMw['Mar-25'].hybrid), n0(B.capacityMw['Mar-26'].hybrid), n0(CJ.hybrid), `${G26.cufHybrid}%`, '49.0%', n0(G26.hybridMu)],
      { hl: true, cells: ['**Total**', `**${n0(B.capacityMw['Mar-25'].total)}**`, `**${n0(B.capacityMw['Mar-26'].total)}**`, `**${n0(CJ.total)}**`, '', '', `**${n0(G26.salesMu)}**`] },
    ], source: 'Q4FY26 and Q1FY27 presentations. CUF = capacity utilisation factor (output ÷ maximum possible). Q1 is the windy season, so wind and hybrid CUFs are seasonal highs.' } },
    { h: 'How a renewable plant earns money' },
    { p: 'A solar or wind plant has no fuel cost. Once built, it earns its contracted tariff on every unit it generates, and operating costs (maintenance, land lease, insurance, staff) are only 6-8% of revenue. So the economics are set on the day the contract is signed and the money is spent: **capex per MW** (₹4-5 cr for solar with trackers), **CUF** (how much sun or wind the site gets, and how much the grid accepts), **tariff** (₹2.4-3.5/kWh in recent auctions) and the **cost of debt** that funds ~75% of the cost. AGEL\'s edge is scale (cheaper equipment and land per MW) and very high availability (solar 99.5% in Q1FY27).' },
    { exhibit: { type: 'table', title: 'Who buys the power (contracted portfolio)', head: ['Buyer', 'Type', 'Tariff (₹/kWh)'], wide: [1], rows: [
      ['SECI (Solar Energy Corporation of India)', 'Central agency; most of Khavda', '2.42-2.54'], ['NTPC, NHPC', 'Central PSUs', 'NHPC 2.55'], ['TANGEDCO (Tamil Nadu)', 'State discom; older Kamuthi-era plants', '7.01 (under appeal)'],
      ['UPPCL, PSPCL, GUVNL, MSEDCL', 'State discoms', 'mostly 2.4-5'], ['AEML (group), Torrent Power', 'Distribution utilities', '3.24 hybrid; 2.22'], ['C&I and merchant; AESL (group) from FY27', 'Corporates, exchanges; group utility', 'infirm merchant ~2.5; AESL "benchmark" ~2.7-3.5'],
      { hl: true, cells: ['**Portfolio weighted average**', 'Solar 3.11, wind 3.52, hybrid 2.87', '**3.12**'] },
    ], source: 'Q1FY27 presentation (counterparty and tariff list); Q1FY27 call (AESL, merchant); AR FY26 (TANGEDCO)' } },
    { p: `**Khavda** is the centre of the growth plan: a 538 sq km site in Gujarat's Rann of Kutch, planned for 30 GW by 2029, with 10.3 GW running at Jun-2026 (9,520 MW AGEL's own, 742 MW built for group companies). Its constraint is the grid: until new transmission arrives (7 GW of evacuation by end-CY2026, management says), some output is curtailed, which cost 5-7% of EBITDA. **Storage** is the next leg: 3.5 GWh of batteries at Jun-2026, 10+ GWh targeted by Mar-2027 and 50 GWh plus 5 GW of pumped hydro by FY30, sold to AESL under 15-year contracts (q1call). **TotalEnergies** owns 50% of three platforms AGEL consolidates (4,553 MW in total), so part of their profit goes to minorities.` },
    { callout: `**So what:** the business is a long-dated annuity on contracts, which makes revenue and EBITDA unusually predictable for an Indian stock. Two things erode that: the merchant share grew to ${pctOf(G26.merchantMu, G26.salesMu)}% of FY26 generation (from ${pctOf(G24.merchantMu, G24.salesMu)}% in FY24), pulling realisation per kWh down from ₹${G24.revPerKwh.toFixed(2)} to ₹${G26.revPerKwh.toFixed(2)}; and new merchant, C&I and storage capacity is now being contracted to a group company (AESL) at prices AGEL has not disclosed.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From 2 GW in 2019 to 20 GW in 2026: built on group funding, a short-seller shock and a US case',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and events that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['Jun-2018', 'Demerged from Adani Enterprises and listed', 'Operating capacity ~2 GW (FY19 1,970 MW)'],
      ['FY20-FY21', 'TotalEnergies becomes a partner: 50% of a solar platform (2,353 MW, now AGE23L) and ~20% of AGEL bought from the promoters', 'Promoter stake 74.9% (Mar-20) → 56.3% (Mar-21); minorities ₹46 cr (Mar-23) → ₹7,614 cr (Mar-24) as the JV platforms were consolidated'],
      ['Oct-2021', 'SB Energy India portfolio acquired', '₹5,621 cr acquisition outflow in FY22; capacity 3.5 → 5.4 GW'],
      ['FY23', 'Preferential issue of 2.0 cr shares', '₹3,898 cr of equity (Screener cash flow)'],
      ['Jan-2023', 'Short-seller report on the Adani group', `Stock ₹${n1(pxOn('2023-01-20'))} (20-Jan-2023) → ₹486.5 (24-Feb-2023), −75%; from a peak of ₹2,882.8 (Apr-2022, weekly)`],
      ['Jan-2024', 'Promoter warrants: 6.31 cr at ₹1,480.75 (₹9,350 cr)', '₹2,338 cr paid FY24, ₹7,012 cr FY26 on conversion; shares 158.4 → 164.7 cr; promoters 56.4% → 62.4%'],
      ['Nov-2024', 'US DOJ indictment (Gautam Adani, Sagar Adani, Vneet Jaain) and SEC complaint over AGEL\'s 2021 bond disclosures; AGEL not a defendant', `Stock ₹${n1(pxOn('2024-11-14'))} → ₹${n1(pxOn('2024-11-22'))} in a week (−29%); a ~US$600 mn bond dropped; TotalEnergies halts new funding`],
      ['FY26', 'Record build: 5,051 MW added; perpetual securities ₹749 cr redeemed', 'Capacity 14.2 → 19.3 GW; capex ₹30,365 cr; borrowings ₹80,040 → 1,03,545 cr'],
      ['10-Dec-2025', 'TotalEnergies sells ~1.74% in block deals at ~₹970', 'Its stake 18.99% → 17.25%'],
      ['May-Aug 2026', 'SEC consent settlement proposed (US$18 mn in penalties, no admission); US court dismisses the criminal case against the three AGEL directors (10-Aug-2026)', 'Removes the main legal overhang on group funding; SEC judgment approval not confirmed by 30-Sep'],
      ['22-Sep-2026', 'SEBI settles a 2024 disclosure case against five group companies incl. AGEL (~₹1.5 cr in total)', 'No admission; closes the AGEL proceeding'],
    ], source: 'AR FY24, AR FY26; Screener.in prices (weekly closes); press and regulator sources in deep.json' } },
    { callout: '**What history says about risk:** the operating business has never had a bad year; the stock has had several. Twice in four years (Jan-2023, Nov-2024) group-level events cut the price by 30-75% within weeks, and each time borrowing kept growing. The market price of AGEL has been driven far more by the group\'s standing than by the plants.' },
  ],
};

const industry = {
  id: 'industry', nav: 'The industry', kicker: 'Industry', title: 'India needs ~45-50 GW of renewables a year to reach 500 GW of clean capacity by 2030; storage and the grid are now the bottleneck',
  blocks: [
    { p: `${D.industry.demand} ${D.industry.auctions}` },
    { p: `${D.industry.economics} The industry has changed in three ways since 2023: (1) auction tariffs for plain solar have settled at ₹2.4-2.6/kWh, so returns come from scale and cost, not price; (2) buyers now want power around the clock, so hybrids, batteries and pumped hydro command better tariffs; (3) transmission lags generation in the best resource areas (Rajasthan, Gujarat), so curtailment has become a real cost.` },
    { p: `**Competition.** ${D.competition} Listed pure-play peers are recent: NTPC Green and ACME Solar both listed in Nov-2024. At the 30-Sep-2026 close NTPC Green traded at ~${n1(X.P.NTPCGREEN.evEbitda)}x trailing EV/EBITDA and ACME Solar at ~${n1(X.P.ACMESOLAR.evEbitda)}x (Screener).` },
    { callout: '**So what:** demand for AGEL\'s product is not the question: India will buy all the clean power it can connect. The questions are price (auction tariffs are low and falling for plain solar), the grid (how much can be evacuated from Khavda) and capital (who funds ~₹2 lakh cr of build-out at what cost).' },
  ],
};

module.exports = { business, history, industry };
