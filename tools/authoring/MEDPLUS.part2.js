// MedPlus report, part 2: what the company does, history and corporate actions, industry and the tailwind test.
const X = require('./MEDPLUS.ctx');
const { C, D, F, A, b, BL, build, n0, n1, sa, Q1, FY26, HIST, CAGR, shortName, USED, P } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const PR = C.profile, I = D.industry;
// Pharmacy revenue by category, Rs cr (board presentation filed 21-Jul-2026, "Revenue by category"; Rs mn / 10)
const CAT = { rows: ['Branded medicines', 'Branded non-pharma (FMCG, wellness)', 'Own-label medicines', 'Own-label non-pharma', 'Sales to franchisees and B2B', 'Membership and other fees'],
  FY25: [4080.0, 639.5, 683.7, 499.7, 55.5, 62.8], FY26: [4356.6, 614.6, 822.3, 685.5, 190.5, 83.2], Q1FY26: [998.7, 142.1, 197.6, 134.7, 22.4, 15.2], Q1FY27: [1198.1, 166.5, 200.9, 175.4, 85.9, 13.0] };
const tot = k => CAT[k].reduce((s, x) => s + x, 0), gr = (a, c) => `${a >= c ? '+' : '−'}${Math.abs(Math.round((a / c - 1) * 100))}%`;

const business = {
  id: 'business', nav: 'What MedPlus does', kicker: 'The business', title: `India's second-largest pharmacy chain: ${n0(Q1.stores)} small stores packed into nine states, selling more and more of its own labels`,
  blocks: [
    { p: `MedPlus runs neighbourhood pharmacies under one green signboard. At 30-Jun-2026 it had ${n0(Q1.stores)} stores in ${PR.states} and ${PR.cities} cities, ${PR.areaMnSqft} mn sq ft in all; the average store is only ${PR.avgStoreSqft} sq ft. It calls itself the second-largest pharmacy retailer in India (Apollo Pharmacy is the largest). Stores are opened in clusters around a shared warehouse, so one area gets many stores before the company moves to the next. The same stores take online and phone orders and deliver within about two hours; online orders were ~₹104 cr in Q1FY27, about ${n1(103.7 / Q1.revenue * 100)}% of revenue. The founder, Gangadi Madhukar Reddy, started the business in Hyderabad in ${PR.founded} and still runs it.` },
    { p: `Almost all revenue (${n1(Q1.pharmacyRevenue / Q1.revenue * 100)}% in Q1FY27) is pharmacy retail. Diagnostics (pathology and imaging centres in Hyderabad sold through a subscription plan) brought in ₹${n0(BL.base.diagnostics)} cr in FY26, and optical and other small lines ₹${n1(BL.base.others)} cr. Inside the pharmacy, two things matter for profit. First, **own-label products**: ${PR.privateLabelSkus} items, made for MedPlus by contract manufacturers and sold at a discount to brands but at a much higher margin to MedPlus. Second, **who owns the store**: since FY26 about half of new stores are franchised, mostly to long-serving employees; MedPlus sells them stock at a ~9.5-10% margin instead of earning the full retail margin.` },
    { exhibit: { type: 'table', title: 'Pharmacy revenue by category (₹ crore)', head: ['', 'FY25', 'FY26', 'Growth', 'Q1FY26', 'Q1FY27', 'Growth'], rows: [
      ...CAT.rows.map((r, i) => [r, n0(CAT.FY25[i]), n0(CAT.FY26[i]), gr(CAT.FY26[i], CAT.FY25[i]), n0(CAT.Q1FY26[i]), n0(CAT.Q1FY27[i]), gr(CAT.Q1FY27[i], CAT.Q1FY26[i])]),
      { hl: true, cells: ['**Pharmacy retail segment**', `**${n0(tot('FY25'))}**`, `**${n0(tot('FY26'))}**`, gr(tot('FY26'), tot('FY25')), `**${n0(tot('Q1FY26'))}**`, `**${n0(tot('Q1FY27'))}**`, gr(tot('Q1FY27'), tot('Q1FY26'))] },
      ['Own-label share of store sales', `${n1((CAT.FY25[2] + CAT.FY25[3]) / (tot('FY25') - CAT.FY25[4] - CAT.FY25[5]) * 100)}%`, `${n1((CAT.FY26[2] + CAT.FY26[3]) / (tot('FY26') - CAT.FY26[4] - CAT.FY26[5]) * 100)}%`, '', `${n1((CAT.Q1FY26[2] + CAT.Q1FY26[3]) / (tot('Q1FY26') - CAT.Q1FY26[4] - CAT.Q1FY26[5]) * 100)}%`, `${n1((CAT.Q1FY27[2] + CAT.Q1FY27[3]) / (tot('Q1FY27') - CAT.Q1FY27[4] - CAT.Q1FY27[5]) * 100)}%`, ''],
    ], source: 'Board presentation filed with the exchanges on 21-Jul-2026 ("Revenue by category", ₹ mn ÷ 10). Own-label share here is of company-owned store sales; the investor deck quotes a slightly lower share of all pharmacy revenue (20.0% in Q1FY27).' } },
    { exhibit: { type: 'table', title: 'Our revenue build (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [5], rows: [
      ['Pharmacy retail', n0(BL.base.pharmacy), ...build.map(r => n0(r.p)), rs(BL._pharmacyWhy.split(' The internal')[0])],
      ['Diagnostics', n0(BL.base.diagnostics), ...build.map(r => n0(r.d)), rs(BL._diagnosticsWhy)],
      ['Others (optical)', n1(BL.base.others), ...build.map(r => n1(r.o)), 'Small; grows with the store base'],
      { hl: true, cells: ['**Revenue**', `**${n0(A.sales[b])}**`, ...F.sales.map(v => `**${n0(v)}**`), 'Sum of the lines = model revenue (checked in MEDPLUS.ctx.js)'] },
    ], source: 'Q4FY26 presentation (segment income statement); GAM estimates' } },
    { callout: '**So what:** this is a volume business on a thin margin. About two-thirds of sales are other companies\' medicines sold at a ~20% discount to the printed price; the profit comes from the fifth of sales that is own-label, and from stores getting busier as they age.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: twenty years of clusters, an IPO in 2021, a store-opening binge in FY23-24, then a margin story',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['2006', 'Founded in Hyderabad by Gangadi Madhukar Reddy; the first clusters are built in Telangana and Andhra Pradesh.', 'Start of the cluster model: many small stores around one warehouse.'],
      ['Dec-2021', rs(`IPO and listing. ${PR.ipo.split(' (')[0]}.`), `₹600 cr of new money; at Mar-22 the company held ₹${n0(C.cashByYear[2022])} cr of cash and deposits and owed banks ₹143 cr.`],
      ['FY23', `${n0(HIST[1].netAdds)} net new stores in one year (${n0(HIST[0].stores)} to ${n0(HIST[1].stores)}); bank debt repaid.`, `Revenue +${Math.round((sa('FY23').revenue / sa('FY22').revenue - 1) * 100)}% but net profit fell from ₹${n0(sa('FY22').pat)} cr to ₹${n0(sa('FY23').pat)} cr: new stores lose money for about a year. Cash fell to ₹${n0(C.cashByYear[2023])} cr.`],
      ['FY24', `${n0(HIST[2].netAdds)} more stores (to ${n0(HIST[2].stores)}).`, `Operating EBITDA after rent only ${HIST[2].opEbitdaPct}% of revenue; EPS ₹${n1(sa('FY24').eps)}.`],
      ['FY25', `Openings slowed to ${n0(HIST[3].netAdds)}; a hard push on own-label medicines (share up 5 points).`, `Gross margin ${HIST[2].grossMarginPct}% → ${HIST[3].grossMarginPct}%; net profit more than doubled to ₹${n0(sa('FY25').pat)} cr; older-store growth slowed to ${HIST[3].matureRevGrowthPct}%.`],
      ['FY26', `${n0(HIST[4].netAdds)} net stores, about half franchised; network passes 5,000.`, `Gross margin ${HIST[4].grossMarginPct}%; net profit ₹${n0(sa('FY26').pat)} cr (+46%); lease liabilities up ₹305 cr.`],
      ['Jun-2026', 'State minimum wages raised sharply (Karnataka +60%, Telangana +25% or more).', 'Employee cost +21% y/y in Q1FY27 with only one month of the new wages.'],
      ['21 and 22-Jul-2026', 'Q1FY27 results; board approves ~₹155 cr of food-park and wellness projects; share price falls 17.8% intraday; projects put on hold on the results call.', 'Net profit −22% y/y. No money spent on the projects. The episode is the basis of our Governance flag.'],
    ], source: 'Company presentations FY23-FY27; AR FY23 and AR FY26; Q1FY27 call; Business Today (22-Jul-2026); Screener.in' } },
    { callout: '**The pattern:** MedPlus has alternated between growing the network (FY23-24, weak profit) and harvesting margin (FY25-26, strong profit). FY27 tries to do both: 800 new stores and a margin recovery. History says one usually gives.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: a huge, fragmented trade where chains are still small and everyone discounts',
  blocks: [
    { p: rs(`${I.note} Rivals: ${I.rivals}`) },
    { bullets: [
      '**Medicine prices are printed on the pack**, and many are capped by the government. A chemist competes on discount, location and whether the medicine is in stock. MedPlus gives up to ~20% off the printed price on larger bills (19% for many customers since 7-Jul-2026).',
      '**Acute and chronic buying differ.** Someone with a fever wants the medicine now, nearby. Someone with diabetes buys the same medicines every month and can shop around or order online. The company\'s decks cite Technopak: chronic medicines are ~37% of the market, and that is where online-only pharmacies mostly compete.',
      '**Online and quick-commerce rivals are funded to lose money.** The MD\'s view (Q1FY27 call): they "are bleeding cash", and MedPlus will not match free 10-minute delivery at a 20% discount. That protects margin today but concedes some chronic-care customers.',
      '**Labour is the second-largest cost after goods.** Every store needs qualified pharmacists; wages are set partly by state minimum-wage orders, as Q1FY27 showed.',
      '**Own labels are the chains\' answer.** A chain large enough can have common medicines made under its own name. This works only if customers trust the substitute, and MedPlus has just found a limit to how hard it can push.',
    ] },
    { exhibit: { type: 'table', title: 'MedPlus against listed retailers (there is no other listed pharmacy chain)', head: ['Company', 'FY26 revenue (₹ cr)', 'Revenue CAGR FY23-26', 'EBITDA margin', 'ROE'], rows: ['MEDPLUS', ...USED, 'APOLLOHOSP'].map(s => [s === 'MEDPLUS' ? '**MedPlus**' : shortName(s) + (s === 'APOLLOHOSP' ? ' (owns Apollo Pharmacy; mostly hospitals)' : ''), n0(P[s].revenue), CAGR[s] != null ? n1(CAGR[s]) + '%' : '–', P[s].ebitdaMargin != null ? P[s].ebitdaMargin + '%' : '–', P[s].roe != null ? P[s].roe + '%' : '–']), source: 'Screener.in (FY26; trailing figures at 30-Sep-2026). EBITDA margins are after Ind AS 116.' } },
    { callout: '**Data gap:** we could not source an independent, dated estimate of market size, the organised share or rivals\' store counts published before 30-Sep-2026. The statements above are the company\'s or ours, and are labelled.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the shift to organised pharmacy reach MedPlus? Yes for revenue; only partly for profit',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Does it reach MedPlus?', 'Evidence'], wide: [2], rows: [
      ['Customers moving from independent chemists to chains', '**Yes**', `Revenue CAGR ${n1(CAGR.MEDPLUS)}% over FY23-26; stores older than 12 months grew ${HIST[4].matureRevGrowthPct}% in FY26 and ${Q1.matureRevGrowthPct}% in Q1FY27 with no price-led help disclosed.`],
      ['Room to add stores', '**Yes, at a cost**', `${n0(Q1.stores)} stores, 663 added in 12 months, 800 guided for FY27. But ${Q1.storesUnder2yPct}% of stores are under two years old and stores under 12 months cost ₹${n1(-Q1.youngStoreDrag)} cr of operating EBITDA in Q1FY27 alone.`],
      ['Own labels lifting margin', '**Partly; stalled in Q1**', `Share of pharmacy revenue rose from ${HIST[1].privateLabelPct}% (FY23) to ${HIST[4].privateLabelPct}% (FY26), then fell to ${Q1.privateLabelPct}% in Q1FY27 as customers pushed back.`],
      ['Ageing population and chronic disease', '**Yes, shared with online rivals**', 'Chronic medicines are the repeat purchase; they are also the part of the market online pharmacies target (company deck, citing Technopak).'],
      ['Operating leverage on central costs', '**Not yet**', `Operating margin after rent: ${HIST[1].opEbitdaPct}% (FY23), ${HIST[4].opEbitdaPct}% (FY26), ${Q1.opEbitdaPct}% (Q1FY27). Wage orders and new warehouses have absorbed the leverage.`],
    ], source: 'Company presentations and calls; Screener.in; GAM Research' } },
    { callout: '**Verdict:** the growth tailwind is real and MedPlus captures it. Turning that growth into profit depends on own-label acceptance and labour cost, and Q1FY27 went the wrong way on both.' },
  ],
};

module.exports = { business, history, industry, tailwind };
