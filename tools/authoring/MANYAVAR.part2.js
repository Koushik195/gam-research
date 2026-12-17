// Vedant Fashions report, part 2: what the company does, history and corporate actions, industry and the tailwind test.
const X = require('./MANYAVAR.ctx');
const { C, D, F, BL, build, n0, n1, sa, P, CAGR, shortName } = X;
const B = C.business, I = D.industry, NW = B.network['Jun-26'], SH = B.storeHistory, CS = B.customerSales;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');

const business = {
  id: 'business', nav: 'What Vedant does', kicker: 'The business', title: 'India\'s celebration-wear brand house: five brands, ~650 stores, and franchisees who fund the shops',
  blocks: [
    { p: rs(`${B.what} ${B.model}`) },
    { p: rs(`${B.channels} At Jun-2026: ${NW.domesticEbo} domestic EBOs (${NW.domesticEboSqftMn} mn sq ft), ${NW.sis} shop-in-shops, ${NW.intl} international stores, ${NW.total} in all.`) },
    { exhibit: { type: 'table', title: 'From customer sales to revenue: our build (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [5], rows: [
      ['Customer sales (at retail prices, incl. GST)', n0(BL.base.customerSales), ...build.map(r => n0(r.cs)), `+${BL.customerSalesGrowth.join('% / +')}%: SSSG ~3-5% plus net area growth; the 2027 wedding calendar (Q4FY27, Q1FY28)`],
      ['Revenue as % of customer sales', n1(BL.base.conversionPct) + '%', ...build.map(r => n1(r.conv) + '%'), 'Net of GST (18% on ~90% of the range since Sep-2025), franchisee commission and expected returns'],
      { hl: true, cells: ['**Revenue (= model)**', `**${n0(sa('FY26').revenue)}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', '{{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}'] },
    ], source: 'Q1FY27 presentation (customer sales); Screener.in standalone revenue; GAM estimates (assumptions.json "build", checked against the model in MANYAVAR.ctx.js)' } },
    { callout: `**So what:** Vedant is a brand and design company that sells wholesale to franchisees who run the stores. It owns almost no fixed assets (₹${n0(C.balanceMar26.ppe)} cr of property and equipment at Mar-26), so a franchise rupee of sales costs it nothing in capex. The catch: the store network is only as healthy as franchisee economics, and those depend on sales per sq ft, which have fallen since FY23.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a Kolkata shop to a 2022 IPO in which the company raised nothing; the founder still owns 75%',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h.year, rs(h.event), h.src.replace(/https?:\/\/(www\.)?([^/]+)\/\S*/g, '$2').replace(/\s+;/g, ';')]), source: 'Company filings and press as cited' } },
    { callout: `**Impact on the numbers:** (1) The Feb-2022 IPO and the May-2023 offer for sale were both sales by existing holders: no new money came in and no shares were issued. (2) The MCPL merger (Nov-2024) ended consolidated reporting; the standalone accounts now are the whole company, and the model uses Screener's standalone series (FY22-23 standalone revenue ₹${n0(sa('FY22').revenue)} / ₹${n0(sa('FY23').revenue)} cr is slightly below the consolidated ₹1,041 / ₹1,355 cr the company presents). (3) Ind AS 116 puts store leases below EBITDA: FY26 lease payments were ~₹${n0(C.cashflow.FY26.leasePrincipal + C.cashflow.FY26.leaseInterest)} cr (₹${n1(C.cashflow.FY26.leasePrincipal)} cr principal + ₹${n1(C.cashflow.FY26.leaseInterest)} cr interest), shown as depreciation and interest, not rent. (4) The Sep-2025 GST rise cut the revenue Vedant keeps from each rupee of customer sales.` },
  ],
};

const IND = ['MANYAVAR', 'TRENT', 'PAGEIND', 'GOCOLORS', 'ARVINDFASN', 'METROBRAND', 'BATAINDIA', 'DMART'];
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A huge, fragmented wedding market moving to brands, but more slowly than the brands hoped',
  blocks: [
    { p: rs(`${I.size} ${I.drivers}`) },
    { p: rs(I.competition) },
    { exhibit: { type: 'table', title: 'Listed apparel and retail companies: growth and profitability', head: ['Company', 'FY26 revenue (₹ cr)', 'Revenue CAGR FY23-26', 'EBITDA margin', 'Trailing P/E (30-Sep-2026)'], rows: IND.map(s => [s === 'MANYAVAR' ? '**Vedant Fashions**' : shortName(s), n0(P[s].revenue), CAGR[s] != null ? n1(CAGR[s]) + '%' : '–', P[s].ebitdaMargin != null ? P[s].ebitdaMargin + '%' : '–', P[s].pe != null && P[s].pe > 0 ? n1(P[s].pe) + 'x' : '–']), source: 'Screener.in (revenue CAGR from each company\'s Screener profit-and-loss table; Vedant, Page and Go Fashion standalone); P/E at the NSE close on 30-Sep-2026' } },
    { callout: `**So what:** Vedant is by far the most profitable name in Indian apparel retail, but since FY23 it has grown slower (${n1(CAGR.MANYAVAR)}% a year) than Go Fashion (${n1(CAGR.GOCOLORS)}%) or Trent (${n1(CAGR.TRENT)}%), in line with Page (${n1(CAGR.PAGEIND)}%). Branded wedding wear is still a small part of a large market, so the issue is not room to grow but whether Vedant is still taking share.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the wedding tailwind reach Vedant? The 2027 calendar does; the shift to brands is going to others too',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Vedant?', 'Evidence'], wide: [2], rows: [
      ['More wedding dates in 2027', 'Yes', `${I.tailwind} FY27 quarters (MOSL): 24 / 5 / 11 / 29 dates vs 29 / 0 / 17 / 20 in FY26. Q1FY27 customer sales grew 3.4% with 24 dates vs 29.`],
      ['Shift from tailors and unbranded shops to brands', 'Partly', `Customer sales +${n1((Math.pow(CS.cr[4] / CS.cr[1], 1 / 3) - 1) * 100)}% a year FY23-26 vs JM Financial's ~16% a year for branded wedding wear (Jul-2025): new brands took much of the shift.`],
      ['Women\'s celebration wear (Mohey) and premium (Twamev)', 'Yes, small', 'Both growing, per management; revenue by brand is not disclosed.'],
      ['Value segment and online', 'Starting', 'Diwas on Myntra, Amazon, Blinkit and Zepto; MBO + SIS + e-commerce ~5% of revenue (Q1FY27 call).'],
      ['GST 2.0 (Sep-2025)', 'No: a headwind', rs(C.gst.text)],
      ['Rival store closures', 'Not yet', rs(C.guidance.competition)],
    ], source: 'Company presentations and calls; MOSL 27-Jul-2026 (wedding dates); JM Financial 3-Jul-2025; Screener.in' } },
    { callout: '**Verdict:** the one tailwind clearly reaching Vedant is the calendar: Jan-Jun 2027 has about 73 wedding dates against 44 in Jan-Jun 2026 (MOSL). That supports FY27-28 growth but is a timing effect. The structural tailwind (formalisation) has reached Vedant less than its peers since FY23. It needs SSSG above the ~3% of the last year to prove it is taking share again.' },
  ],
};

module.exports = { business, history, industry, tailwind };
