// Cummins India report, part 4: Q1FY27 and what management said, earnings quality, ownership, governance, forecasts vs street.
const X = require('./CUMMINSIND.ctx');
const { C, D, F, A, AS, n0, n1, b, SQ, QL, Q1, latest, epsCagr } = X;
const RP = C.relatedParty, MG = C.management;

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: record revenue, the weakest margin in nine quarters, and a departing MD',
  blocks: [
    { p: `Consolidated revenue ₹${n0(Q1.revenueConsolidated)} cr (+${n1(Q1.revenueYoY)}%), EBITDA ₹${n0(Q1.ebitdaScreener)} cr (${n1(Q1.opm)}% against 21.5% a year earlier), net profit ₹${n0(Q1.patConsolidated)} cr (+1%), EPS ₹${Q1.eps}. Standalone sales ₹${n0(Q1.salesStandalone)} cr: domestic +22%, exports flat; domestic power generation +${Q1.pgYoY}% (data centres ${Q1.dcShareOfPg}% of it), distribution +${Q1.distYoY}%, industrial +${Q1.indYoY}%. Gross margin fell to ${Q1.grossMargin}% from ${Q1.grossMarginPrior}% (PL) on steel, pig iron, aluminium and copper inflation, freight and supplier labour shortages; employee cost rose on the annual merit increase and a variable-pay true-up. Standalone PBT before exceptional items was ₹${n0(Q1.pbtBeforeExcStandalone)} cr (−0.7%). Brokers called it a revenue beat and a margin miss (MOSL expected 21.3% EBITDA, PL 21.6%). On 5-Aug-2026 MD Shveta Arya resigned with effect from 31-Aug-2026; Cummins Inc. is looking for a successor.` },
    { exhibit: { type: 'table', title: 'What management said (Q1FY27 call, 6-Aug-2026; Q4FY26 call, 29-May-2026)', head: ['Topic', 'Comment'], wide: [1], rows: [
      ['Demand', '"Demand is outpacing supply for everyone" in high horsepower; power generation orders strong across manufacturing, data centres, residential and commercial realty; mining better, construction flat, rail strong'],
      ['Pricing and margins', 'One price increase at the start of Q2; realisation lags at least a quarter because of backlogs; "will we be able to recover all commodity increases through this price rise? No."'],
      ['Data centres', '40% of domestic power generation in Q1 (23% a year earlier); enquiries now for "next year and the year after"; customers want deliveries brought forward, not delayed'],
      ['Distribution', '"Absolutely has the potential to grow at 20%"; Q1 slowed on a high base and parts availability'],
      ['Capacity and capex', 'Utilisation 70-75%; capex in line with recent years; no decision yet on local QSK78/QSK95 capacity'],
      ['Royalty', 'Rates of 1-8% for different services standardised to 4%: "a little standardization of royalty and nothing more"'],
      ['Guidance', 'May-2026: "moderate growth across segments" in FY27; no numeric guidance'],
    ], source: 'Q1FY27 call transcript (filed 11-Aug-2026); Q4FY26 call transcript (filed 3-Jun-2026)' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: a record in Q1FY27', unit: 'Revenue (₹ crore, consolidated)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Quarterly net profit: flat for five quarters', unit: 'Net profit (₹ crore, consolidated)', x: QL, series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in (Q3FY26 after the labour-code charge)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts and real cash; the related-party flows are the thing to watch',
  blocks: [
    { p: `Cash from operations was ₹${n0(A.cfo[b])} cr in FY26 (${Math.round(A.cfo[b] / A.pat[b] * 100)}% of profit) and ₹${n0(A.cfo.slice(-5).reduce((s, x) => s + x, 0))} cr over FY22-26 against ₹${n0(A.pat.slice(-5).reduce((s, x) => s + x, 0))} cr of profit; the JV/associate profit (₹266 cr) arrives as dividends (₹217 cr in FY26) below operating cash. Exceptional items are small and explained (FY26 labour codes ₹94 cr, subsidiary-sale gain ₹13 cr). The auditor is Price Waterhouse & Co (since 2021, re-appointed in Aug-2026).` },
    { p: `**Related parties** are large in both directions. Purchases from Tata Cummins (₹${n0(RP.purchases.tataCummins)} cr) and Cummins Technologies India (₹${n0(RP.purchases.ctipl)} cr, up from ₹1,065 cr) plus other group companies (₹${n0(RP.purchases.others)} cr) were ~${Math.round((RP.purchases.tataCummins + RP.purchases.ctipl + RP.purchases.others) / (RP.purchases.totalPurchases + RP.purchases.tradedGoods) * 100)}% of material and traded-goods purchases; sales to group companies were ₹${n0(RP.sales.cumminsLtdUK + RP.sales.ctipl + RP.sales.others)} cr (~${Math.round((RP.sales.cumminsLtdUK + RP.sales.ctipl + RP.sales.others) / A.sales[b] * 100)}% of revenue); royalty and support services ₹${n0(RP.royaltyFY26 + RP.supportFY26)} cr; reimbursements to Cummins Technologies India ₹295 cr (₹138 cr in FY25). Material ones need shareholder approval each year under SEBI's rules (AGM notice, Jul-2026). Analysts asked on both recent calls whether more data-centre content sourced from group entities dilutes Cummins India's margin; management said it picks "the best path to market".` },
    { callout: '**Accounting flag: GREEN**, with a governance watch on transfer pricing. The numbers are clean and cash-backed; the risk is economic, not accounting: how much of each rupee of Indian demand stays with the listed company.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 Cummins Inc. held ${D.ownership.categoriesPct.promoter}%, foreign investors ${D.ownership.categoriesPct.fii}%, domestic institutions ${D.ownership.categoriesPct.dii}% and the public ${D.ownership.categoriesPct.public}% across ${n0(D.ownership.shareholders)} shareholders. At Mar-2026 mutual funds held ${D.ownership.categoriesMar26.mutualFunds}%, banks and insurers ${D.ownership.categoriesMar26.banksFiInsurance}% and individuals ${D.ownership.categoriesMar26.individuals}% (AR FY26). Foreign funds rose from 14.0% (Mar-2023) to 21.2% while domestic institutions fell from 23.6% to 19.1%. The free float is 49%; Cummins Inc. received ₹756 cr of dividends in FY26.` },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a disciplined multinational subsidiary, with a leadership gap at the as-of date',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', 'Cummins Inc. (USA) 51% throughout our data (FY17 onwards); Chair Jennifer Mary Bush and other non-executive directors from Cummins Inc.', 'Positive: technology, brand, export access'],
      ['Management', `${MG.md}. CFO ${MG.cfo}. MD pay ${MG.mdPayRatio}x the median employee (FY26)`, 'Gap: no successor named by 30-Sep-2026'],
      ['Board', `Independent directors: ${MG.independents}`, 'Adequate'],
      ['Capital allocation', 'Capex ~2% of revenue; 70-77% dividend payout; no acquisitions; Cummins Sales & Service subsidiary sold (effective Apr-2025)', 'Shareholder-friendly'],
      ['Related parties', 'Royalty standardised at 4%; support services doubled; ~half of purchases from group companies; FY27 RPT limits raised', 'Watch'],
      ['Disclosure', 'Business-line sales every quarter; no margin by line; no numeric guidance', 'Fair'],
      ['Audit', MG.auditor, 'Neutral'],
    ], source: 'AR FY26; Q1FY27 call; exchange filing (05-Aug-2026)' } },
  ],
};

const SB = latest.filter(s => s.eps && s.eps.FY28E);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our EPS is 7-14% below the street for FY28E: slower exports and margins that recover only partly',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts', head: ['₹ crore', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['growth', `${Math.round(A.salesGrowth[b])}%`, '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Other income (incl. JV/associate)', n0(A.otherIncome[b]), '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      ['Net profit', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', `**${n1(A.eps[b])}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Screener.in; GAM estimates' } },
    { exhibit: { type: 'table', title: 'EPS: GAM vs brokers that disclose estimates (₹)', head: ['Source (date)', 'FY27E', 'FY28E', 'FY29E', 'GAM FY28E vs'], rows: [
      ...SB.map(s => [`${s.broker} (${s.date})`, s.eps.FY27E ? n1(s.eps.FY27E) : '–', n1(s.eps.FY28E), s.eps.FY29E ? n1(s.eps.FY29E) : '–', `${Math.round((F.eps[1] / s.eps.FY28E - 1) * 100)}%`]),
      { hl: true, cells: ['**GAM Research**', '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**', ''] },
    ], source: 'Citi (01-Jun-2026), MOSL (06-Aug-2026), PL (07-Aug-2026; standalone EPS)' } },
    { p: `Why we are lower: (1) revenue: we model {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} growth against the brokers' 16-19%, with exports up only 6% in FY27E and non-data-centre gensets growing slowly; (2) margin: {{F.ebitdaMargin.0|pct}} in FY27E after Q1's 18.0% (MOSL 20.3%, PL 21.2%), rising to {{F.ebitdaMargin.2|pct}} by FY29E, because management says the Q2 price increase will not recover all the inflation and the parent's support charges have stepped up. EPS grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n1(A.eps[b])} to FY29E, against the street's ~19-20%. Other income includes ~₹${n0(AS.otherIncome[0] - 230)} cr a year of JV/associate profit.` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };
