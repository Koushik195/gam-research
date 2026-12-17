// Bikaji Foods report, part 2: what the company does, history and corporate actions, industry and the tailwind test.
const X = require('./BIKAJI.ctx');
const { C, D, F, BL, LINES, build, n0, n1, sa, P, CAGR, shortName, Q1, SET } = X;
const PR = C.profile, MX = C.mixFY26, G = C.guidance, I = D.industry;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const LBL = { ethnic: 'Ethnic snacks (bhujia, namkeen)', sweets: 'Packaged sweets (rasgulla, gulab jamun, soan papdi)', western: 'Western snacks (chips, extruded snacks)', papad: 'Papad', retail: 'Retail (The Hazelnut Factory stores)', others: 'Other (gift packs, frozen, bakery, traded goods)' };
const gr = l => `+${BL.growth[l].join('% / +')}%`;

const business = {
  id: 'business', nav: 'What Bikaji does', kicker: 'The business', title: 'A Bikaner bhujia maker turned national snack brand: 69% ethnic snacks, 69% from three home states',
  blocks: [
    { p: rs(`Bikaji Foods International makes and sells Indian snacks and sweets under the Bikaji brand: bhujia and namkeen (${MX.categoryPct.ethnic}% of FY26 category sales), packaged sweets (${MX.categoryPct.sweets}%), western snacks such as chips and extruded snacks (${MX.categoryPct.western}%), papad (${MX.categoryPct.papad}%) and others (frozen food, gift packs, cookies). ${PR.plants} Installed capacity is ${n0(PR.capacityTonnes.total)} tonnes a year, ~${PR.utilisationPct}% used. The company sells through distributors and super-stockists to ~${PR.totalReachLakhOutlets} lakh outlets (${n0(PR.directOutlets['Jun-26'])} served directly at Jun-2026), plus modern trade, e-commerce and quick commerce (~${MX.ecomPct}% of sales), exports (~${MX.geographyPct.exports}%) and, since Oct-2024, The Hazelnut Factory sweet and gifting shops (${Q1.retail.stores} stores at Jun-2026).`) },
    { p: `**Where it sells.** Rajasthan, Assam and Bihar (the "core" markets) gave ${MX.geographyPct.core}% of FY26 sales; the six "focus" states (Uttar Pradesh, Punjab, Haryana, Delhi, Karnataka, Chhattisgarh) ${MX.geographyPct.focus}%; the rest of India ${MX.geographyPct.other}%; exports ${MX.geographyPct.exports}%. Family packs are ${MX.familyPackPct}% of sales and small impulse packs ${MX.impulsePct}%; the company calls itself the market leader in family packs (Q1FY27 presentation).` },
    { exhibit: { type: 'table', title: 'From category sales to revenue: our build (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Growth FY27-29E'], wide: [5], rows: [
      ...LINES.map(l => [LBL[l], n1(BL.base[l]), ...build.map(r => n0(r[l])), gr(l)]),
      ['Government grants incl. PLI, and scrap', n1(BL.base.grants), ...build.map(r => n0(r.grants)), 'PLI ₹50 cr in FY27, then nil'],
      { hl: true, cells: ['**Revenue (= model)**', `**${n0(sa('FY26').revenue)}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', '{{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}'] },
    ], source: 'AR FY26 and Q4FY26 presentation (FY26 base); GAM estimates (assumptions.json "businessLines", checked against the model in BIKAJI.ctx.js)' } },
    { callout: `**So what:** this is a volume business in a commodity-heavy category. Bikaji wins on taste recognition (Bikaneri bhujia), price points and distribution depth in its home states. Its growth now depends on taking share in large states where it is still small (UP grew ${Q1.upGrowthPct}% in Q1FY27) and on moving the mix towards western snacks, sweets, exports and stores. Our build puts ethnic snacks at +12-13% and the newer lines at +16-50%.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a Bikaner bhujia shop to a 2022 IPO that raised no new money, then a string of small acquisitions',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened'], wide: [1], rows: C.corporateActions.map(h => [h.date, rs(h.what)]), source: 'AR FY25-26 (milestones, AOC-1, notes on business combinations); company announcements; Trade Brains (block deal, 7-Aug-2025); press as cited in company.json' } },
    { callout: `**Impact on the numbers:** (1) The Nov-2022 IPO was an offer for sale; the company got no new money and issued no new shares. (2) The Hazelnut Factory is consolidated from Oct-2024 although Bikaji owns 49%, so its revenue (₹${n0(MX.retailRevenue.FY26)} cr in FY26) and its profit or loss is in our numbers, with the outside holders' share (and that of Ariba's 45% minority) shown as minority interests: a ₹${n1(-C.fy26.nci)} cr loss in FY26. The model uses owners' profit (FY26 ₹${n0(C.fy26.patOwners)} cr, not the group's ₹${n0(C.fy26.patGroup)} cr). (3) The Vindhyawasini merger restated FY25. (4) JBDSPL (74%, Jul-2026) and the Nepal JV are too small to change our forecasts; no pro-forma adjustment is needed.` },
  ],
};

const IND = ['BIKAJI', 'BRITANNIA', 'TATACONSUM', 'HINDUNILVR', 'ITC', 'MARICO', 'DABUR', 'GODREJCP', 'EMAMILTD', 'COLPAL', 'NESTLEIND', 'GOPAL'];
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A ₹50,000 cr snack market growing ~8-10% a year, still mostly local brands and loose namkeen',
  blocks: [
    { p: rs(`${I.size} ${I.drivers}`) },
    { p: rs(I.competition) },
    { exhibit: { type: 'table', title: 'Listed FMCG and snack companies: growth and profitability', head: ['Company', 'FY26 revenue (₹ cr)', 'Revenue CAGR FY23-26', 'EBITDA margin', 'Trailing P/E (30-Sep-2026)'], rows: IND.map(s => [s === 'BIKAJI' ? '**Bikaji Foods**' : shortName(s) + (SET.includes(s) ? '' : ' (not in the peer set)'), P[s]?.revenue != null ? n0(P[s].revenue) : '–', CAGR[s] != null ? n1(CAGR[s]) + '%' : '–', P[s]?.ebitdaMargin != null ? P[s].ebitdaMargin + '%' : '–', P[s]?.pe != null && P[s].pe > 0 ? n1(P[s].pe) + 'x' : '–']), source: 'Screener.in (revenue CAGR from each company\'s Screener profit-and-loss table; Nestle India not computed across its change of year-end); P/E at the NSE close on 30-Sep-2026' } },
    { callout: `**So what:** Bikaji has grown revenue ${n1(CAGR.BIKAJI)}% a year since FY23, faster than any company in the FMCG set (Tata Consumer ${n1(CAGR.TATACONSUM)}%, Marico ${n1(CAGR.MARICO)}%, Britannia ${n1(CAGR.BRITANNIA)}%) and far faster than Gopal Snacks (${n1(CAGR.GOPAL)}%), the only other listed ethnic-snack maker we could test. Its EBITDA margin (${P.BIKAJI.ebitdaMargin}%) is at the bottom of the table with Tata Consumer's (${P.TATACONSUM.ebitdaMargin}%); only Gopal Snacks (${P.GOPAL.ebitdaMargin}%) is lower: it sells low-priced packs of commodity-heavy food. The market has paid for the growth, not the margin.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the shift to packaged snacks reach Bikaji? Yes in its home states and UP; less in western snacks, where the big brands are',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Bikaji?', 'Evidence'], wide: [2], rows: [
      ['Loose namkeen moving to packaged brands', 'Yes', `Ethnic snacks +${n1((sa('FY26').ethnic / sa('FY23').ethnic) ** (1 / 3) * 100 - 100)}% a year FY23-26 against ~10% for namkeen (Technavio, cited in AR FY26); share of traditional snacks 7.6% (AR FY26).`],
      ['Growth in under-served large states', 'Yes', `Focus states ${MX.geographyPct.focus}% of sales and +${Q1.geography.focus[2]}% in Q1FY27; UP +${Q1.upGrowthPct}%. Management budgets ~20% a year for focus states.`],
      ['Quick commerce and modern trade', 'Yes, small', `E-commerce and quick commerce ~${MX.ecomPct}% of sales, quick commerce +${Q1.qcomGrowthPct}% in Q1FY27 (call).`],
      ['Packaged Indian sweets and gifting', 'Partly', `Packaged sweets +${n1((sa('FY26').sweets / sa('FY23').sweets) ** (1 / 3) * 100 - 100)}% a year FY23-26 vs ~15% for the category (IMARC, cited in AR FY26); The Hazelnut Factory adds premium gifting.`],
      ['Western snacks (chips, extruded)', 'Partly', `+${n1((sa('FY26').western / sa('FY23').western) ** (1 / 3) * 100 - 100)}% a year FY23-26 from a small base (8% of sales), in a segment led by the large FMCG brands.`],
      ['Indian diaspora demand (exports)', 'Starting', rs(`${G.exportsShare}.`)],
      ['Government incentive (PLI)', 'Ending', `₹${n0(C.pli.byYear.FY24)} cr in FY24 to ~₹50 cr in FY27, nil after; a headwind of ~150 bp of margin in FY28.`],
    ], source: 'Company presentations and calls; AR FY26 MD&A (IMARC, Technavio); GAM calculation' } },
    { callout: '**Verdict:** the two biggest tailwinds, formalisation of ethnic snacks and growth outside the home states, are reaching Bikaji: ethnic snacks have grown faster than the ~10% a year forecast for namkeen, and the focus states faster than the core. Western snacks are a harder fight against global brands. The one tailwind that is ending is the PLI incentive.' },
  ],
};

module.exports = { business, history, industry, tailwind };
