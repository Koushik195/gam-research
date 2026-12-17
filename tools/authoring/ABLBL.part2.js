// ABLBL report, part 2: what the company does, demerger history and corporate actions, industry and the tailwind test.
const X = require('./ABLBL.ctx');
const { C, D, F, BL, build, n0, n1, sa, P, shortName } = X;
const B = C.business, I = D.industry, DM = C.demerger, F26 = C.fy26;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y}`; };
const ch = F26.channelsLifestyle;

const business = {
  id: 'business', nav: 'What ABLBL does', kicker: 'The business', title: 'One of India\'s largest menswear brand houses: four power brands, three growth brands, ~3,350 stores, ~65% of them franchised',
  blocks: [
    { p: rs(`${B.what} Store network: ${n0(B.stores.Mar26)} brand stores and ${B.stores.areaMnSqftMar26} mn sq ft at Mar-26 (${n0(B.stores.Jun26)} at Jun-26), in ${B.stores.citiesTowns} cities and towns; ${D.industry.franchiseShare}. ${B.subsidiary.split('. FY26')[0]}.`) },
    { p: `Lifestyle Brands sold ₹${n0(ch.retail)} cr through retail (own and franchised stores and outlets), ₹${n0(ch.wholesale)} cr wholesale (department stores and multi-brand outlets), ₹${n0(ch.ecommerce)} cr online and ₹${n0(ch.others)} cr through other channels in FY26 (Q4FY26 presentation). In Q1FY27, across the company, retail was ${n0(C.q1fy27.channels.retail[1])} cr (+${n1((C.q1fy27.channels.retail[1] / C.q1fy27.channels.retail[0] - 1) * 100)}%), wholesale ${n0(C.q1fy27.channels.wholesale[1])} cr (+${n1((C.q1fy27.channels.wholesale[1] / C.q1fy27.channels.wholesale[0] - 1) * 100)}%) and e-commerce ${n0(C.q1fy27.channels.ecommerce[1])} cr (+${n1((C.q1fy27.channels.ecommerce[1] / C.q1fy27.channels.ecommerce[0] - 1) * 100)}%).` },
    { exhibit: { type: 'table', title: 'From segments to model revenue: our build (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [5], rows: [
      ['Lifestyle Brands (consolidated)', n0(BL.base.lifestyle), ...build.map(r => n0(r.l)), `+${BL.lifestyleGrowth.join('% / +')}%: 150-200 net stores a year (+5-6% area) plus 7-8% LTL, less some H2FY27 fade`],
      ['Emerging Business (consolidated)', n0(BL.base.emerging), ...build.map(r => n0(r.e)), `+${BL.emergingGrowth.join('% / +')}%: Reebok and innerwear in the high teens in Q1FY27`],
      ['Elimination', n0(BL.base.elimination), ...build.map(r => n0(r.x)), 'Inter-segment sales'],
      ['Consolidated revenue', n0(F26.consolidated.revenue), ...build.map(r => n0(r.cons)), ''],
      { hl: true, cells: ['**Standalone revenue (= model)**', `**${n0(sa('FY26').revenue)}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', `Consolidated × ${BL.base.standaloneToConsolidated} (FY26 ratio); {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}`] },
    ], source: 'Q4FY26 presentation (segments); Screener.in standalone revenue; GAM estimates (assumptions.json "build", checked against the model in ABLBL.ctx.js within 1%)' } },
    { callout: `**So what:** ABLBL is a brand and retail company, not a manufacturer (it makes some product in its own factories, including ABGL). The four power brands are mature, profitable and widely distributed; the growth brands are small, licensed (Reebok, American Eagle) or still scaling (innerwear). Most of the value is in Lifestyle Brands; most of the change in profit over the next three years should come from Emerging Business margins and operating leverage.` },
  ],
};

const history = {
  id: 'history', nav: 'History & the demerger', kicker: 'History', title: 'Built as Madura over three decades, carved out of ABFRL in 2025: 1 share for 1, listed 23-Jun-2025',
  blocks: [
    { exhibit: { type: 'table', title: 'The demerger, step by step', head: ['Date', 'What happened'], wide: [1], rows: [
      [shortDate(DM.incorporated), 'ABLBL incorporated'], [shortDate(DM.boardApproval), 'ABFRL board approves the demerger of the Madura Fashion & Lifestyle division (MFL) into ABLBL'],
      [shortDate(DM.appointedDate), 'Appointed date: accounts of the demerged business start here (so FY25 is the first audited year)'], [shortDate(DM.nclt), 'NCLT Mumbai sanctions the scheme'],
      [shortDate(DM.effectiveDate), 'Scheme effective; Ashish Dikshit MD, Vishak Kumar Deputy MD & CEO; ABGL becomes a 100% subsidiary'],
      [shortDate(DM.recordDate), rs(`Record date: ${DM.ratio}; ${(DM.shares / 1e7).toFixed(2)} cr shares allotted`)], [shortDate(DM.listed), 'Listed on BSE and NSE; first weekly close ₹' + n0(X.firstWeek[1])],
    ], source: rs(DM.src) } },
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [shortDate(h.date), rs(h.event), h.src]), source: 'Company filings as cited' } },
    { callout: rs(`**Impact on the numbers:** (1) No pre-FY25 audited accounts exist for the business as now constituted; the FY10-24 revenue figures in this report are the company's own chart and are not in the model. (2) The FY25 accounts already include a ₹${n0(-C.fy25.standalone.exceptional)} cr write-down on restructuring a business unit (Forever 21, closed); FY26 a ₹${n0(-F26.standalone.exceptional)} cr Labour Code charge. (3) ${DM.what} (4) The scheme makes ABLBL bear the demerged division's past liabilities: ABFRL has a GST demand of ₹308 cr, of which ~₹272 cr relates to MFL and would be reimbursed by ABLBL if it is upheld (AR FY26 note 44; management: outflow 'remote'). (5) There is no pre-listing share price, which limits the valuation history to 15 months.`) },
  ],
};

const IND = ['ABLBL', 'TRENT', 'PAGEIND', 'MANYAVAR', 'GOCOLORS', 'ARVINDFASN', 'ABFRL', 'METROBRAND', 'BATAINDIA', 'DMART', 'VMM'];
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A ₹7.5 lakh crore western-wear market, ~57% branded and growing ~13% a year; value fashion is growing faster than formal menswear',
  blocks: [
    { p: `The company estimates the Indian apparel retail market at ~₹${I.apparelRetailFY26LakhCr} lakh crore in FY26, rising to ~₹${I.apparelRetailFY30LakhCr} lakh crore by FY30 (${I.apparelCagrPct}% a year). Western wear (formal, casual, inner and sportswear) is ₹${I.westernWearFY26LakhCr} lakh crore, growing ${I.westernWearCagrPct}% a year to ₹${I.westernWearFY30LakhCr} lakh crore by FY30; the branded part is ₹${I.brandedWesternFY26LakhCr} lakh crore growing ${I.brandedWesternCagrPct}% a year, with innerwear (${I.innerwearCagrPct}%) and sportswear (${I.sportswearCagrPct}%) the fastest (AR FY26, company estimates; the underlying source is not named). ${I.demandNote}` },
    { p: 'Competition differs by arena: in formal and smart-casual menswear ABLBL\'s four brands lead against Raymond, Arvind Fashions\' brands and Blackberrys; in value fashion, Trent\'s Zudio, Reliance Trends and Vishal Mega Mart are growing far faster; in innerwear Page Industries (Jockey) dominates; in sportswear global brands (Nike, Adidas, Puma) and Indian D2C brands compete with Reebok. These positions are our reading of public company disclosures, not market-share data.' },
    { exhibit: { type: 'table', title: 'Listed apparel and retail companies at the 30-Sep-2026 close', head: ['Company', 'Revenue, last FY (₹ cr)', 'EBITDA margin', 'Trailing P/E', 'Trailing EV/EBITDA'], rows: IND.map(s => [s === 'ABLBL' ? '**ABLBL**' : shortName(s), P[s]?.revenue != null ? n0(P[s].revenue) : '–', P[s]?.ebitdaMargin != null ? P[s].ebitdaMargin + '%' : '–', P[s]?.pe > 0 ? n1(P[s].pe) + 'x' : '–', P[s]?.evEbitda > 0 ? n1(P[s].evEbitda) + 'x' : '–']), source: 'Screener.in via asof-peers.js; multiples at the NSE close on 30-Sep-2026 (trailing; Screener basis: P/E on profit before exceptional items; EV incl. leases where reported as borrowings)' } },
    { callout: '**So what:** ABLBL is one of the largest players in a part of the market (men\'s formal and smart-casual) that is growing more slowly than apparel overall. Its margins are mid-table; its trailing EV/EBITDA is among the lowest in the table (with Go Fashion and Arvind Fashions). The market is paying for growth (Trent, DMart, Page), and ABLBL has not shown much of it yet.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the branded-apparel tailwind reach ABLBL? Partly: through small towns, e-commerce and the growth brands, not through formalwear',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches ABLBL?', 'Evidence'], wide: [2], rows: [
      ['Shift from unbranded to branded western wear (~13% a year to FY30)', 'Partly', 'FY26 revenue +7%; Lifestyle Brands +8%, retail LTL 8% (Q4FY26 presentation). Revenue grew ~2% a year over FY20-24 on the company\'s own chart.'],
      ['Small-town consumption', 'Yes', 'Small-town network: double-digit LTL for the fifth quarter running in Q1FY27; 500+ small-town stores (Q1FY27 call).'],
      ['E-commerce and quick commerce', 'Yes', 'E-commerce +23% in Q1FY27; own website +50%+; innerwear is the largest quick-commerce line (Q1FY27 presentation and call).'],
      ['Athleisure, sportswear and innerwear', 'Yes, small', 'Emerging Business +19% in Q1FY27; Reebok 210+ stores, innerwear ~38,000 trade outlets (Q4FY26 presentation).'],
      ['Premiumisation', 'Yes', 'Management: traction strongest at mid-to-premium price points (Q1FY27 call).'],
      ['Value fashion (Zudio, Trends, V-Mart, Vishal)', 'No: a competitor', 'Peter England is the value brand, but the fastest-growing value retailers are rivals.'],
    ], source: 'Company presentations and calls (Q4FY26, Q1FY27); AR FY26' } },
    { callout: '**Verdict:** the tailwind reaches ABLBL through channels (small towns, online) and its smaller brands, not through its core category. That supports 9-10% revenue growth with execution; it does not make ABLBL a Trent-style compounder.' },
  ],
};

module.exports = { business, history, industry, tailwind };
