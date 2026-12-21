// ANANTRAJ report, part B-3: industry, tailwind test, the data-centre business.
const X = require('./ANANTRAJ.ctx');
const { C, D, SG, AS, A, b, F, N, n0, n1, n2, fx, SH, MOSL, MP, BK, price } = X;
const I = D.industry, AN = I.anarockQ2_2026, PE = I.propEquityQ2_2026, DI = I.dataCentres, DC = C.dc, q1 = C.q1fy27, SQ = SG.quarterly, EM = BK('Emkay'), DN = N.now.by.dc, B = N.BASE;
const colo = DC.coloRentLakhPerMwMonth * 12 / 100, cloudMw = (DC.revenueTargetAt63Mw - DC.fy27TargetMw * colo) / (DC.cloudRevenueCrPerMwYear - colo), dcF = F.seg.dc.revenue, dcE = F.seg.dc.adjEbitda;
const q2 = C.dcQuarterly.q2Split, dcBook = DC.capitalEmployedSep25 + (A.grossBlock[b] - A.grossBlock[b - 1] - 187);

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: Gurugram homes are selling at higher prices in smaller numbers; data-centre capacity is being added faster than it is being filled',
  blocks: [
    { p: 'Anant Raj sits in two industries that have little to do with each other. One is the market for luxury homes in Gurugram. The other is the Indian data-centre market, where it is a small and new operator. We take them in turn.' },
    { h: 'Homes in the Delhi region' },
    { exhibit: { type: 'tiles', tiles: [
      { k: 'Homes sold in the Delhi region, April-June 2026', v: n0(AN.ncrUnits), d: `${AN.ncrYoY}% on a year earlier (Anarock). PropEquity counts ${n0(PE.ncrUnits)}, ${PE.ncrYoY}%` },
      { k: 'New homes launched', v: n0(AN.ncrLaunchUnits), d: `${AN.ncrLaunchYoY}% on a year earlier` },
      { k: 'Average price', v: `+${AN.ncrPriceYoY}%`, d: 'On a year earlier' },
      { k: 'Gurugram', v: n0(AN.gurugramSales), d: `Homes sold; ${n0(AN.gurugramLaunches)} launched, ${n0(AN.gurugramLaunches / AN.ncrLaunchUnits * 100)}% of the region's launches` },
    ] } },
    { p: `**Fewer homes, higher prices.** In the June 2026 quarter the number of homes sold in the Delhi region fell while average prices rose ${AN.ncrPriceYoY}%, and launches fell by two-fifths. Gurugram is where most of the new supply and most of the price rise are. This pattern suits a developer with a few expensive projects on land it already owns, which is what Anant Raj is. It is also the pattern of a market late in its upswing: when volumes fall and prices keep rising, buyers are fewer and richer, and sales depend on a small number of them.` },
    { bullets: [
      `**Anant Raj's exposure is narrow.** Every named project is in Sector 63A. The company's next two projects are priced, on management's figures, at ₹22,000-24,000 a sq ft, against about ₹${n0(C.resi.gh1.asp)} at the tower it sold out in 2024.`,
      '**Its competitors are much larger.** DLF, Godrej Properties and Signature Global, each far larger, also sell homes in Gurugram. Anant Raj\'s edge is that its land is paid for, not that its brand commands a premium (see Competitive position).',
      '**We have no data on its own sales.** The company publishes no bookings or collections, so we cannot say whether it is gaining or losing share. The only figure is Crisil\'s: about ₹1,200 cr of sales in FY25.',
    ] },
    { h: 'Data centres in India' },
    { exhibit: { type: 'tiles', tiles: [
      { k: 'Capacity operating, top seven cities, mid-2026', v: `${n0(DI.cwH1_2026Mw)} MW`, d: `${n0(DI.cwAddedH1Mw)} MW added in six months (Cushman & Wakefield)` },
      { k: 'Colocation space vacant', v: `${n1(DI.cwVacancyPct)}%`, d: 'Mid-2026' },
      { k: 'Planned by 2030', v: `${n0(DI.cwPipeline2030Mw)} MW`, d: `${n0(DI.cwUnderConstructionMw)} MW under construction` },
      { k: 'Anant Raj today', v: `${DC.operationalMw} MW`, d: `${n1(DC.operationalMw / DI.cwH1_2026Mw * 100)}% of the capacity in the top seven cities; its sites are outside them` },
    ] } },
    { p: `**Demand is real and so is supply.** ICRA expects Indian data-centre capacity to rise from about ${n0(DI.icraFy25Mw)} MW in FY25 to ${n0(DI.icraFy28MwLow)}-${n0(DI.icraFy28MwHigh)} MW by FY28, with investment of ${fx(DI.icraCapex).replace('Rs', '₹')}. Cushman & Wakefield counts ${n0(DI.cwPipeline2030Mw)} MW planned by 2030, twice what exists. Most of it is being built by operators with global or large-group backing (NTT, STT GDC, CtrlS, Sify, Yotta, AdaniConneX, Nxtra), in Mumbai and Chennai, where the undersea cables land, for the large cloud companies.` },
    { p: `**Anant Raj is a different kind of operator.** Its sites are in Haryana. Its colocation customers are mostly government bodies (about 75%), reached through its empanelment with the IT ministry as a cloud provider and with BSNL as a data-centre provider. Its own cloud service is aimed at the same customers. That is a real niche: public bodies buy through approved lists. It is also a niche where one buyer's budget and tender terms set the price, and where the large operators can compete if the returns stay high.` },
    { exhibit: { type: 'table', title: 'What the industry facts mean for Anant Raj', head: ['Fact', 'Detail', 'Source'], wide: [1], rows: I.points.map(p => [`**${p[0]}**`, fx(p[1]), p[2]]), source: 'As shown; all published on or before 30-Sep-2026. Anarock and Cushman & Wakefield figures are from press coverage of their reports' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: two real tailwinds, one of them already in the reported numbers and the other mostly still a plan',
  blocks: [
    { p: 'A tailwind helps a stock only if the company captures it, if it shows in cash and not only in announcements, and if the price has not already paid for it. We test the two that the bulls rely on.' },
    { exhibit: { type: 'table', title: 'Do the tailwinds reach shareholders?', head: ['Tailwind', 'Is it real?', 'Does Anant Raj capture it?', 'Is it in the numbers?', 'Verdict'], wide: [1, 2, 3], rows: [
      ['**Luxury housing in Gurugram**', `Yes. Prices in the Delhi region rose ${AN.ncrPriceYoY}% in a year and Gurugram takes close to half of launches`, 'Yes, on owned land in one sector. One tower project sold out at launch in 2024', `In profit, yes: revenue and profit have risen every year since FY21. In cash, not yet: operations used ₹${n0(-C.fy26.cf.cfo)} cr in FY26 and buyers owe ₹${n0(N.now.by.owed.gross)} cr for work booked`, 'AMBER'],
      ['**Data centres and government cloud**', `Yes. Capacity in India is set to double by FY28 (ICRA)`, `Partly. ${DC.operationalMw} MW built in owned buildings and a government-approved cloud service; but handover has lagged build by a year, and the company is small against its rivals`, `Just starting: ₹${n0(C.fy26.dc.revenue)} cr of revenue in FY26, ₹${n0(q1.dcRevenue)} cr in the June 2026 quarter. Management's ₹${n0(DC.revenueTargetFy32)} cr by FY32 is a plan`, 'AMBER'],
      ['**Is it in the price?**', `The stock trades at ${n2(X.pbTrail)} times its March 2026 book. Before April 2023 it traded below book`, '', `Motilal Oswal puts ₹${MP.dataCentres} of its ₹${MOSL.tp} target on data centres: ${n0(MP.dataCentres * SH)} cr for a business that earned about ₹${n0(SG.annual[2].dcEbitda)} cr of operating profit in FY26`, 'RED'],
    ], source: 'GAM Research, from the sources in Industry and Data centres' } },
    { callout: '**Verdict: AMBER.** Both tailwinds are real and the company is in the path of both. But in homes the profit has not yet arrived as cash, and in data centres most of the value the market and the brokers count lies in capacity that is not yet built, for customers who have not yet signed, at prices that a doubling of industry supply could change.' },
  ],
};

const planRows = DC.sites.map(s => [s[0], `${s[1]} MW`, s[0] === 'Manesar' ? `${DC.manesarMw} MW` : s[0] === 'Panchkula' ? `${DC.panchkulaMw} MW` : '–']);
const datacentres = {
  id: 'datacentres', nav: 'Data centres', kicker: 'Deep-dive', title: `Data centres: ₹${n0(q1.dcRevenue)} cr a quarter today; half of what brokers pay for the stock`,
  blocks: [
    { p: `This is the part of Anant Raj the market is most excited about, and the part we know least about. The company reports it inside a single segment. It gives revenue for the business in its presentations, a margin on its calls, and nothing on depreciation, capital employed or debt. Below is what has been disclosed, what we assume, and how far apart the views are.` },
    { exhibit: { type: 'table', title: 'The plan, site by site', head: ['Site', 'Planned IT load', 'Operational at 30-Jun-2026'], rows: [...planRows, { hl: true, cells: ['**Total**', `**${DC.fy32TargetMw} MW by FY32**`, `**${DC.operationalMw} MW**`] }], source: `Q1FY27 investor presentation. Milestones: ${DC.fy27TargetMw} MW by March 2027 and ${DC.fy28TargetMw} MW in FY28. Buildings for about ${DC.buildingsReadyMw} MW already exist. ${fx(DC.apMou).replace(/ \(pptQ1[^)]*\)/, '')}. Earlier documents gave 307 MW; the difference is Andhra Pradesh` } },
    { pair: [
      { type: 'column', title: 'Revenue by quarter', unit: '₹ crore', x: SQ.map(x => x.q), series: [{ name: 'Data-centre and cloud revenue', values: SQ.map(x => Math.round(x.dcRev)), fmt: 'num' }], labels: 'all', source: 'Company presentations; Q2FY26 call' },
      { type: 'column', title: 'Revenue: ours against the brokers and management', unit: '₹ crore', x: ['FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'GAM', values: [C.fy26.dc.revenue, ...dcF].map(Math.round), fmt: 'num' }, { name: 'Emkay (Nov-2025)', values: [null, ...EM.estimates.dcRevenue.slice(1), null], fmt: 'num' }, { name: 'Motilal Oswal (Aug-2026)', values: [null, null, MOSL.estimates.dcRevenueFy28, null], fmt: 'num' }], labels: 'all', source: `Broker notes as dated; GAM estimates. Emkay's ₹${n0(EM.estimates.dcRevenue[0])} cr for FY26 compares with ₹${n0(C.fy26.dc.revenue)} cr reported. Management: ${DC.fy27TargetMw} MW earns ₹${n0(DC.revenueTargetAt63Mw)} cr a year when full` },
    ] },
    { h: 'The arithmetic of the target' },
    { bullets: [
      `**Colocation alone does not get there.** At ₹${DC.coloRentLakhPerMwMonth} lakh a MW a month, one MW of colocation earns ₹${n1(colo)} cr a year. All ${DC.fy27TargetMw} MW let as colocation would earn ₹${n0(DC.fy27TargetMw * colo)} cr, not ₹${n0(DC.revenueTargetAt63Mw)} cr.`,
      `**The rest has to be cloud.** At management's ₹${DC.cloudRevenueCrPerMwYear} cr a MW a year, the target needs about ${n1(cloudMw)} MW of cloud fully sold, earning ₹${n0(cloudMw * DC.cloudRevenueCrPerMwYear)} cr. So close to half of the ₹${n0(DC.revenueTargetAt63Mw)} cr would come from a few MW of the company's own cloud service. In the September 2025 quarter cloud revenue was ₹${n1(q2.cloud)} cr and colocation ₹${n1(q2.colocation)} cr.`,
      `**Cloud is a different business.** It needs about ₹${DC.cloudExtraCapexCrPerMw} cr a MW of servers that wear out in a few years, the company pays for the electricity, and prices are set against the large cloud companies. The 70-75% margin reported so far is for the whole business, over a few quarters and on a small base. We do not know what it will be at scale.`,
      `**Handover has been slow.** ${DC.operationalMw} MW was declared operational in August 2025. Ten months later revenue was running at ₹${n0(q1.dcRevenue * 4)} cr a year. ${DC.operationalMw} MW let entirely as colocation would earn about ₹${n0(DC.operationalMw * colo)} cr, so cloud is already lifting the figure; but the pace is well short of what "operational" suggests.`,
    ] },
    { h: 'What we assume' },
    { p: `We forecast data-centre revenue of ₹${n0(dcF[0])} cr, ₹${n0(dcF[1])} cr and ₹${n0(dcF[2])} cr for FY27E-FY29E at a 70% operating margin: operating profit of ₹${n0(dcE[2])} cr by FY29E, more than the homes business. ${fx(AS.segments.find(s => s.key === 'dc')._why)}` },
    { exhibit: { type: 'table', title: 'Our discounted cash flow of the funded plan, 117 MW (₹ crore)', head: ['', ...DN.rows.map(r => r.fy)], rows: [
      ['Revenue', ...DN.rows.map(r => n0(r.rev))], ['Operating profit (70%)', ...DN.rows.map(r => n0(r.ebitda))], ['Tax', ...DN.rows.map(r => n0(-r.tax))], ['Capital spending', ...DN.rows.map(r => n0(-r.capex))], { hl: true, cells: ['**Free cash flow**', ...DN.rows.map(r => `**${n0(r.fcf)}**`)] }, ['Present value', ...DN.rows.map(r => n0(r.pv))],
    ], source: `GAM Research. Discount rate ${B.r}%; growth after FY29E of ${B.dcG.join('%, ')}%; upkeep spending ${B.dcUpkeep}% of revenue from FY30E; tax 25.17%; growth after FY36E ${B.dcTg}% a year. Present value of the ten years ₹${n0(DN.pvFlows)} cr; of everything after ₹${n0(DN.pvTv)} cr (${n0(DN.pvTv / DN.ev * 100)}% of the total); value at March 2026 ₹${n0(DN.ev)} cr, ₹${n0(DN.v)} cr rolled to 30-Sep-2026` } },
    { p: `**Our value: ₹${n0(DN.v)} cr, or ₹${n0(DN.v / SH)} a share.** That is about ${n1(DN.v / dcBook)} times the roughly ₹${n0(dcBook)} cr we estimate has been put in so far, and it assumes revenue of ₹${n0(DN.rows[DN.rows.length - 1].rev)} cr by FY36E from 117 MW. Motilal Oswal's value is ₹${MP.dataCentres} a share (₹${n0(MP.dataCentres * SH)} cr) and Emkay's was ₹367 a share. The gap between our figure and Motilal Oswal's is ₹${n0(MP.dataCentres - DN.v / SH)} a share: almost exactly the gap between our asset value and the share price. **Whoever is right about the data centres is right about the stock.**` },
    { callout: `**What is not in our value.** The 240 MW beyond the funded 117 MW (Rai and Andhra Pradesh), because neither the money nor the customers have been disclosed. And the demerger: listing the business separately changes who holds it, not what it earns. A separately listed data-centre company may well trade at a high multiple for a time. That would be a reason the share price could stay above our target; it is not a cash flow we can count.` },
  ],
};
module.exports = { industry, tailwind, datacentres };
