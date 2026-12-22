// Schaeffler India report, part 4: H1 CY26, earnings quality, ownership, governance, forecasts vs street.
const X = require('./SCHAEFFLER.ctx');
const { C, D, F, A, M, n0, n1, b, H1, CY, RP, latest, epsCagr } = X;
const MG = C.management, Q = M.quarterly, qi = l => Q.labels.indexOf(l), qs = (k, ls) => ls.reduce((s, l) => s + Q[k][qi(l)], 0);
const H26 = ['Q1CY26', 'Q2CY26'], H25 = ['Q1CY25', 'Q2CY25'], H2 = ['Q3CY25', 'Q4CY25'];
const g = (k, a, z) => (qs(k, z) / qs(k, a) - 1) * 100, Q1 = H1.q1, Q2 = H1.q2;

const h1 = {
  id: 'h1', nav: 'H1 CY26 & outlook', kicker: 'Latest results', title: `H1 CY26: revenue +${Math.round(g('sales', H25, H26))}%, margin flat at ${n1(qs('ebitda', H26) / qs('sales', H26) * 100)}%, profit +${Math.round(g('pat', H25, H26))}%`,
  blocks: [
    { p: `Consolidated revenue for January-June 2026 was ₹${n0(qs('sales', H26))} cr (+${n1(g('sales', H25, H26))}%), EBITDA ₹${n0(qs('ebitda', H26))} cr (${n1(qs('ebitda', H26) / qs('sales', H26) * 100)}% margin, Screener basis; ${n1(qs('ebitda', H25) / qs('sales', H25) * 100)}% a year earlier), net profit ₹${n0(qs('pat', H26))} cr (+${n1(g('pat', H25, H26))}%) and EPS ₹${n1(qs('eps', H26))}. Profit grew a little faster than revenue: EBITDA rose ${n1(g('ebitda', H25, H26))}%, other income was ₹${n0(qs('otherIncome', H26))} cr (₹${n0(qs('otherIncome', H25))} cr) and depreciation ₹${n0(qs('dep', H26))} cr (₹${n0(qs('dep', H25))} cr). By division (standalone): AT +${H1.h1Growth.at}%, ICX +${H1.h1Growth.icx}%, VLS +${H1.h1Growth.vls}%, BIS +${H1.h1Growth.bis}%. In Q2CY26 (Apr-Jun 2026) standalone revenue was ₹${n0(Q2.revenueSA)} cr and company-defined EBITDA ₹${n1(Q2.ebitdaSA)} cr (${Q2.ebitdaMarginSA}%, including ₹${Q2.interestIncomeNet} cr of net interest income); Koovers lost ${Math.abs(Q2.krsvEbitdaMargin)}% at EBITDA on ₹${Q2.krsvRevenue} cr. Standalone free cash flow was only ₹${Q2.fcf} cr in Q2 as inventory was built; working capital rose to ${H1.workingCapitalPctSales}% of revenue.` },
    { exhibit: { type: 'table', title: 'What management said (Q2CY26 call, 23-Jul-2026; AR 2025)', head: ['Topic', 'Comment'], wide: [1], rows: C.guidance.map(([t, c]) => [t, c]), source: 'Q2CY26 call transcript (filed 28-Jul-2026); AR 2025' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: up year on year in every quarter shown', unit: 'Revenue (₹ crore, consolidated)', x: Q.labels, series: [{ name: 'Revenue', values: Q.sales, fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'line', title: 'Quarterly EBITDA margin: 17.3-18.7% for three years', unit: 'EBITDA margin (%, Screener basis)', x: Q.labels, series: [{ name: 'Margin', values: Q.labels.map((_, i) => Math.round(Q.ebitda[i] / Q.sales[i] * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 14, max: 21, source: 'Screener.in (consolidated)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: cash-backed profits; transfer pricing is the judgement area',
  blocks: [
    { p: `Cash from operations was ₹${n0(A.cfo[b])} cr in CY25 (${Math.round(A.cfo[b] / A.pat[b] * 100)}% of profit) and ₹${n0(A.cfo.slice(-5).reduce((s, x) => s + x, 0))} cr over CY21-25 against ₹${n0(A.pat.slice(-5).reduce((s, x) => s + x, 0))} cr of profit; the weaker years (CY21, CY24) were inventory builds. There were no exceptional items in CY22-CY25. Walker Chandiok & Co LLP audited the CY25 accounts; the board has approved Price Waterhouse Chartered Accountants LLP as the next statutory auditor (AR 2025). Contingent liabilities are small: ₹87.7 cr at Dec-2025, mainly a ₹25 cr stamp-duty demand on the 2017 merger, ₹24 cr of indirect-tax and ₹18 cr of income-tax disputes, and ₹21 cr of employee claims (AR 2025 note 36).` },
    { p: `**Transfer pricing** is the main judgement: ${Math.round(RP.salesToGroup / CY.revenueSA * 100)}% of revenue is sold to and ${Math.round((RP.purchasesFG + RP.purchasesRM) / CY.revenueSA * 100)}% bought from Schaeffler companies, and the group charges a ${RP.royaltyPctSales}% royalty plus IT and support fees (₹${n0(RP.itCharges + RP.supportFees)} cr in CY25, up from ₹${n0(RP.itChargesCY24 + RP.supportFeesCY24)} cr). Shareholders approve the related-party limits each year. **Other income** is mostly interest on bank deposits (₹${CY.otherIncomeSA.fdInterest} cr of ₹${CY.otherIncomeSA.total} cr in CY25, standalone), which is real cash income but not operating profit.` },
    { callout: '**Accounting flag: GREEN.** Clean opinion, cash-backed profits, no one-offs. Watch the fees paid to the group, which grew 39% in CY25 against 16% revenue growth.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 the Schaeffler group (${D.ownership.promoterEntity}) held ${D.ownership.categoriesPct.promoter}%, domestic institutions ${D.ownership.categoriesPct.dii}%, foreign investors ${D.ownership.categoriesPct.fii}% and the public ${D.ownership.categoriesPct.public}% across ${n0(D.ownership.shareholders)} shareholders; no pledges. ${D.ownership.change}. Largest domestic holders: ${D.ownership.topDomestic}. A thin free float can make the stock move sharply on block trades by the parent.` },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: professional management, clean books, and a parent that sets the terms',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', 'Schaeffler AG group 74.13% through four German holding companies; no change in years', 'Positive for technology; parent priorities rule'],
      ['Management', `${MG.md}; ${MG.cfo}; ${MG.coo}`, 'Experienced; candid on calls'],
      ['Capital allocation', 'Capex 5-9% of revenue for capacity; one small acquisition (Koovers ₹142 cr, still loss-making); payout 45-48%', 'Sensible'],
      ['Related parties', `Royalty ${RP.royaltyPctSales}% of revenue; group purchases ~28% and sales ~14% of revenue; IT and support fees rising`, 'Watch'],
      ['Disclosure', 'Quarterly presentations and calls with four divisions; no divisional margins; E-mobility revenue not separated', 'Good for an MNC subsidiary'],
      ['Audit', 'Walker Chandiok & Co LLP (CY25); Price Waterhouse approved as successor', 'Neutral'],
    ], source: 'AR 2025; Q2CY26 call' } },
  ],
};

const SB = latest.filter(s => s.eps);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our CY27E EPS matches Nuvama\'s Nov-2025 estimate and is ~8% below Mirae Asset Sharekhan',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (consolidated)', head: ['₹ crore', 'CY25', 'CY26E', 'CY27E', 'CY28E'], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['growth', `${Math.round(A.salesGrowth[b])}%`, '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Depreciation', n0(A.dep[b]), '{{F.dep.0|num}}', '{{F.dep.1|num}}', '{{F.dep.2|num}}'],
      ['Other income', n0(A.otherIncome[b]), '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      ['Net profit', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', `**${n1(A.eps[b])}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Screener.in; GAM estimates' } },
    { exhibit: { type: 'table', title: 'EPS: GAM vs brokers (₹)', head: ['Source (date)', 'CY26E', 'CY27E', 'CY28E', 'GAM CY27E vs'], rows: [
      ...SB.map(s => [`${s.broker} (${s.date})`, s.eps.CY26E ? n1(s.eps.CY26E) : '–', s.eps.CY27E ? n1(s.eps.CY27E) : '–', s.eps.CY28E ? n1(s.eps.CY28E) : '–', s.eps.CY27E ? `${Math.round((F.eps[1] / s.eps.CY27E - 1) * 100)}%` : '–']),
      { hl: true, cells: ['**GAM Research**', '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', '**{{F.eps.2|n1}}**', ''] },
    ], source: 'Mirae Asset Sharekhan (23-Jul-2026, standalone; revenue CY26E-28E ₹10,523 / 11,733 / 12,906 cr, EBITDA margin ~19% on its definition); Nuvama (03-Nov-2025; raised CY26-27E EPS ~4% in Feb-2026 per Reuters)' } },
    { p: `Why: (1) revenue {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} from the division build (AT and exports lead; BIS lags), above Sharekhan's standalone revenue because H1 CY26 already grew 18%; (2) EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}} on Screener's basis, flat to slightly up, as cost pass-through is slow; (3) other income from deposits at ~6% plus ~₹40 cr of other items. Sharekhan's CY26E profit (₹1,477 cr standalone, +23%) needs standalone H2 CY26 profit of ~₹820 cr, up ~29% on H2 CY25 after H1's +17% (₹656 cr vs ₹562 cr), with no margin help yet visible. Our CY26E needs H2 net profit of ₹${n0(F.pat[0] - qs('pat', H26))} cr, +${Math.round(((F.pat[0] - qs('pat', H26)) / qs('pat', H2) - 1) * 100)}% on H2 CY25. EPS grows ~${Math.round(epsCagr)}% a year CY25-28E.` },
  ],
};

module.exports = { h1, quality, ownership, governance, forecasts };
