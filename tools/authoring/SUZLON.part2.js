// Suzlon report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./SUZLON.ctx');
const { C, D, A, n0, n1, n2, b, A26, A25, FY26, Q1, rup, epsPre, byFY } = X;
const HS = C.src;
const srcTxt = s => s.split(';').map(k => { const r = HS[k.trim().split(' ')[0]]; return r ? `${r.t.split(' (')[0]} (${r.published})` : k.trim(); }).join('; ');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Wind turbines and wind farms built to order, plus a 16 GW service annuity',
  blocks: [
    { p: `Suzlon designs, makes and installs wind turbine generators (WTGs) for Indian developers, PSUs and companies buying power for their own use (C&I), and services them for 20-25 years. Its workhorse is the **S144** (3.15-3.3 MW, 105-160 m hub heights; ~9-10 GW of cumulative orders); the **S120** (2.1 MW) serves repowering; the **S175** (5.x MW) won its first Indian order in Jun-2026, with deliveries from late 2026; the **S163** (6.x MW) is for export. It has 4,500 MW a year of nacelle, blade and tower capacity, with three new blade factories under way, and sources >80% of parts locally. Increasingly it sells a whole project (land, connectivity, civil and electrical works, erection: "EPC"), often on sites it has developed itself ("DevCo"): EPC was ~32% of Q1FY27 business against 22% a year earlier, and management targets 50% by FY28.` },
    { exhibit: { type: 'table', title: 'Segments (₹ crore; segment revenue includes inter-segment sales)', head: ['Segment', 'FY24', 'FY25', 'FY26', 'FY26 EBITDA margin*', 'What it is'], wide: [5], rows: [
      ['WTG', '4,215', n0(A25.wtgRev), n0(A26.wtgRev), `${n1((A26.wtgSegProfit + A26.wtgDep) / A26.wtgRev * 100)}%`, 'Turbines, EPC, project execution, land sales'],
      ['O&M services (OMS)', '2,061', n0(A25.omsRev), n0(A26.omsRev), `${n1((A26.omsSegProfit + A26.omsDep) / A26.omsRev * 100)}%`, '16.1 GW fleet in India; Renom multi-brand O&M'],
      ['Foundry & Forging (SE Forge)', '483', n0(A25.ffRev), n0(A26.ffRev), `${n1((A26.ffSegProfit + A26.ffDep) / A26.ffRev * 100)}%`, 'Castings and forgings; ~71% sold to Suzlon (Q1FY27)'],
      ['Others / eliminations', '−262', n0(A25.othersRev + A25.interSeg), n0(A26.othersRev + A26.interSeg), '–', 'Power generation; inter-segment sales removed'],
      { hl: true, cells: ['**Revenue from operations**', '**6,497**', '**10,851**', '**16,679**', '**18.1%**', ''] },
    ], source: 'AR FY24 and FY26 segment notes. *Segment profit + segment depreciation; company basis' } },
    { p: `**Customers and geography.** ${rup(FY26.revSplit)}. The order book at Jun-2026 was 84% PSU and C&I; Gujarat, Karnataka and Andhra Pradesh are the largest states. Exports are 2% of revenue today; Suzlon 2.0 targets 3 GW+ of export orders by FY31.` },
    { callout: `**So what:** two businesses with very different economics. Turbine supply and EPC is cyclical, working-capital-hungry and earns a mid-teens EBITDA margin; O&M is an annuity on a fleet Suzlon built over 30 years and earns 35-40%. In FY26 O&M was 15% of segment revenue but ~29% of segment EBITDA (AR basis). As turbine volumes grow, the group margin is pulled down by mix, which is what Q1FY27 showed.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From near-insolvency to net cash: two restructurings, a rights issue, a QIP and 2.6x the shares',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(([w, t, s]) => [w, rup(t), srcTxt(s)]), source: 'Company filings and press reports as cited' } },
    { exhibit: { type: 'table', title: 'Where the new shares came from (crore shares of ₹2)', head: ['Date', 'Instrument', 'Shares', 'Price (₹)'], rows: [
      ['24-May-2022', 'Optionally convertible debentures held by the erstwhile lenders converted in full (refinancing)', '57.14', 'n.d.'],
      ['23-Sep-2022', 'USD bond (FCCB) conversion', '28.42', '2.49'],
      ['31-Oct-2022', 'Rights issue (5 for 21), partly paid; call paid Mar-2023 to Feb-2024', '240.00', '5.00'],
      ['14-Aug-2023', 'Qualified institutions placement (₹2,000 cr)', '113.96', '17.55'],
      ['FY24-FY26', 'ESOP 2022 allotments (exercise price ₹5)', '~10', '5.00'],
      { hl: true, cells: ['**31-Mar-2026**', '**Shares outstanding**', '**1,371.47**', ''] },
    ], source: 'AR FY23 Directors\' report 5.2; AR FY24 4.1, 5.2; AR FY26 5.2 and corporate governance report 7.7' } },
    { p: `**Impact on the numbers.** Weighted shares rose from ~945 cr (FY21) to ~1,357 cr (FY26), so EPS growth trails profit growth over the period; since FY24 dilution is only ESOPs (7.33 cr options outstanding, 0.5%). The FY23 profit (₹2,887 cr) was almost all the ₹2,719 cr exceptional gain on the refinancing; FY21's (₹104 cr) came from an ₹803 cr gain. Before exceptional items Suzlon earned ₹172 cr in FY23, ₹722 cr in FY24 and, before deferred-tax credits, ~₹1,440 cr in FY25 and ~₹2,090 cr in FY26 (EPS ₹${n2(epsPre[2023])}, ₹${n2(epsPre[2024])}, ₹${n2(epsPre[2025])}, ₹${n2(epsPre[2026])}). The founder, Tulsi Tanti, died in Oct-2022; his brothers lead the board, and since May-2026 an outside Group CEO (Ajay Kapur, ex-Ambuja Cements) runs the business.` },
    { callout: `**Why it matters for valuation:** the since-2021 forward P/E is meaningless for Suzlon: dates in FY22 were priced on FY23's gain-inflated EPS (2-4x), and dates in FY23 on FY24's EPS. Following the house turnaround rule we start the own-multiple window at the break, 1-Apr-2024 (forward P/E ${n1(byFY(2026).med)}x on FY26 EPS before one-offs, ${n1(byFY(2027).med)}x on FY27E, ${n1(byFY(2028).med)}x on FY28E), and show the since-2021 median as a sensitivity.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'India wind: installations doubling to ~10 GW a year, pulled by evening demand; execution, not orders, is the bottleneck',
  blocks: [
    { p: rup(D.industry.demand) },
    { p: rup(D.industry.drivers) },
    { pair: [
      { type: 'column', title: 'India wind installations: 2.3 GW (FY23) to 6+ GW (FY26)', unit: 'GW installed in the year; FY27-28 = management view', x: ['FY23', 'FY24', 'FY25', 'FY26', 'FY27 (mgmt)', 'FY28 (mgmt)'], series: [{ name: 'GW', values: [2.3, 3.3, 4.1, 6, 8, 10], fmt: 'n1' }], labels: 'all', source: 'Q4FY26 call (25-May-2026)' },
      { type: 'column', title: 'Suzlon deliveries vs India installations', unit: 'GW', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'Suzlon deliveries', values: [0.71, 1.55, 2.456], fmt: 'n1' }, { name: 'India installations', values: [3.3, 4.1, 6], fmt: 'n1' }], labels: 'none', source: 'Investor meet (12-Jun-2026); Q4FY26 call. Deliveries and installations are different measures.' },
    ] },
    { p: rup(`${D.industry.competition} ${D.industry.risks}`) },
    { callout: '**Our read:** demand is not the constraint over our forecast period; land, grid connectivity and the last mile of commissioning are. That is why Suzlon is moving into land (DevCo) and EPC, which raises revenue per MW but also working capital and execution risk. The 2026 risk is not a shortage of orders but slower conversion: Q1FY27 industry additions fell 18% while Suzlon\'s erected-but-not-commissioned turbines rose to 1,257 MW.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Suzlon?', title: 'Yes for volumes and service; less so for margins; exports and new businesses not yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches the company', 'Verdict'], wide: [1], rows: [
      ['India wind build-out (8-10 GW a year)', `Deliveries 710 → 1,550 → 2,456 MW; order book 5.9-6.4 GW through FY26; ~1 GW booked Apr-Jul 2026 (Torrent 250 MW, Ayana 200 MW in Aug-Sep)`, '**Strong**'],
      ['FDRE / RTC tenders and evening peaks', 'Wind-led tenders; AP 775 MW PPA being converted to FDRE; 2.1 GW AP development rights extended (Apr-2026)', '**Real, slow to convert**'],
      ['Local content (ALMM)', 'Suzlon fully compliant; utility bids since Aug-2025, C&I from Dec-2026', '**Supportive**'],
      ['Higher pricing', `Revenue per MW up (₹5.6 → ₹6.3 cr) on EPC scope, but Q1FY27 contribution margin 32.1% vs 35.1%; FY26 WTG EBITDA ${n1((A26.wtgSegProfit + A26.wtgDep) / A26.wtgRev * 100)}%`, '**Weak: volume, not price**'],
      ['O&M annuity', `Fleet 16.1 GW in India; O&M revenue +${Math.round((A26.omsRev / A25.omsRev - 1) * 100)}% in FY26; Q1 margin 43%`, '**Strong**'],
      ['Exports, repowering, solar, BESS (Suzlon 2.0)', 'Exports 2% of revenue; first repowering order promised "before we end this year"; BESS partners in discussion', '**Not yet in numbers**'],
    ], source: 'Q4FY26 call (25-May-2026), Q1FY27 call (28-Jul-2026), Q1FY27 presentation, AR FY26; Angel One (28-Sep-2026)' } },
  ],
};

module.exports = { business, history, industry, tailwind };
