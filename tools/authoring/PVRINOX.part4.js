// PVR INOX report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./PVRINOX.ctx');
const { C, D, F, AS, Q1, FY26, SQ, n0, n1, n2, pc, pc1, medOf, latest, f26, pre, lines, otherInt, LB } = X;
const L1 = 'Q1FY27 presentation (23-Jul-2026); call transcript (30-Jul-2026)', s0 = SQ.find(q => q.q === 'Q1FY26'), s1 = SQ.at(-1);
const rup = s => String(s).replace(/Rs ?/g, '₹'), mn = v => String(v).replace('-', '−'), gp = (a, c) => pc1((a / c - 1) * 100);
const TAX = [].concat(AS.taxRate)[0], BS = FY26.balance, AL = C.anonymousAllegations, BB = C.buyback, MG = C.management;

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue +${Q1.revenueGrowthPct}%, EBITDA after rent doubled to ₹${n0(Q1.ebitdaPre)} cr, profit ₹${n1(Q1.pat)} cr against a loss, and net cash for the first time`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'YoY', 'Comment'], wide: [4], rows: [
      ['Revenue from operations', n0(s1.cinRev), n0(s0.cinRev), gp(s1.cinRev, s0.cinRev), `India box office +${Q1.indiaGbocGrowthPct}% with no ₹500 cr film`],
      ['  Movie tickets', n0(s1.tickets), n0(s0.tickets), gp(s1.tickets, s0.tickets), `Admissions ${s1.admitsMn} mn (+${Q1.admitsGrowthPct}%); ticket price ₹${s1.atp} (+${Q1.atpGrowthPct}%); occupancy ${Q1.occupancyPct}% (${Q1.occupancyQ1FY26Pct}%)`],
      ['  Food and beverages', n0(s1.fnb), n0(s0.fnb), gp(s1.fnb, s0.fnb), `Spend per head ₹${s1.sph} (+${Q1.sphGrowthPct}%); food cost ${Q1.cogsPct}% of sales`],
      ['  Advertising', n0(s1.ads), n0(s0.ads), gp(s1.ads, s0.ads), 'Still below a year ago; management expects a pick-up with the big releases of Q3 and Q4'],
      ['  Convenience fees and other', n0(s1.convenience + s1.otherOperating), n0(s0.convenience + s0.otherOperating), gp(s1.convenience + s1.otherOperating, s0.convenience + s0.otherOperating), `Convenience fees +${Q1.splitGrowthPct.convenience}%; other operating income ${mn(Q1.splitGrowthPct.otherOperating)}% (film distribution)`],
      ['EBITDA after rent (before Ind AS 116 and other income)', n1(Q1.ebitdaPre), n1(Q1.ebitdaPreQ1FY26), gp(Q1.ebitdaPre, Q1.ebitdaPreQ1FY26), `${Q1.ebitdaPreMarginPct}% of revenue; fixed costs excl. distribution +${Q1.fixedCostExDistGrowthPct}%`],
      ['Net profit', n1(Q1.pat), mn(n1(Q1.patQ1FY26)), '–', `Depreciation ₹${n1(Q1.depreciation)} cr; finance cost ₹${n1(Q1.financeCost)} cr, of which leases ₹${n1(Q1.leaseInterest)} cr`],
      ['Net cash before leases (period end)', n1(Q1.netCash), '–', '–', `Borrowings ₹${n0(Q1.grossDebt)} cr, cash ₹${n0(Q1.cash)} cr; net debt was ₹${n0(BS.netDebt)} cr at Mar-2026`],
      ['Screens (period end)', n0(Q1.screens), n0(s0.screens), '–', `None opened and ${-Q1.netScreenChange} closed in the quarter`],
    ], source: L1 } },
    { bullets: Q1.guidance.map(g => rup(g) + ' (Q1FY27 call and presentation).') },
    { callout: `**What we take from it:** the first quarter was the weakest of each of the last two years, and this one earned ₹${n0(Q1.ebitdaPre)} cr after rent against ₹${n0(Q1.ebitdaPreQ1FY26)} cr. But one quarter is ${n0(Q1.ebitdaPre / pre[0] * 100)}% of our FY27E figure, and the year depends on the second-half releases. After the results the board used the cash position for a ₹${n0(BB.amount)} cr buyback at ₹${n0(BB.price)} (approved 31-Aug-2026, settled 24-Sep-2026; ${String(BB.subscriptionTimes)} times subscribed), which leaves the company with net debt of roughly ₹220 cr on the June figures (our arithmetic).` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: `Clean audit; adjust for rent outside EBITDA, a ₹${n0(FY26.gainOn4700BC)} cr one-off gain in FY26 profit, and ₹${n0(BS.goodwill)} cr of goodwill`,
  blocks: [
    { bullets: [
      `**EBITDA excludes rent.** Ind AS 116 moves ₹${n0(f26.rentAddback)} cr of FY26 rent into depreciation and interest. Operating cash flow (₹2,160 cr on Screener) overstates cash earnings by the ₹${n0(FY26.cash.leasePaid)} cr of lease payments shown under financing. We value the company on EBITDA after rent and add net new leases to capex in the forecasts.`,
      `**FY26 profit is not a base.** Net profit to owners of ₹${n1(FY26.patOwners)} cr includes a ₹${n1(FY26.gainOn4700BC)} cr pre-tax gain on the sale of 4700BC (tax on it ₹${n1(FY26.taxOnGain)} cr) and a ₹${n1(-FY26.exceptional)} cr one-time Labour Code charge. Profit from continuing operations was ₹${n1(FY26.patContinuing)} cr (EPS ₹${n2(FY26.epsContinuing)} on the old share count). Screener nets exceptional items and the gain into other income, which is why it shows ₹292 cr against the company's ₹${n1(FY26.otherIncomeReported)} cr.`,
      `**EPS in this report is on the post-buyback share count.** FY26 EPS is shown as ₹${n2(FY26.patOwners / X.shares)} (reported: ₹${n2(FY26.epsReported)}) so that it compares with our forecasts on ${n2(X.shares)} cr shares.`,
      `**Other income includes lease accounting.** Of FY26's ₹${n1(FY26.otherIncomeReported)} cr, ₹${n1(FY26.indAsOtherIncome)} cr arises from Ind AS 116 and ₹${n1(FY26.otherIncomePre)} cr is other income before it. We forecast ₹${AS.otherIncome.join(' / ')} cr.`,
      `**Tax.** The FY26 charge was 13% of profit before tax on Screener's figures. The company carries a deferred tax asset of ₹${n0(BS.deferredTaxAsset)} cr (₹${n0(BS.dtaOnLosses)} cr on past losses), which rests on future taxable profits. We charge ${TAX}% in the forecasts.`,
      `**Goodwill** of ₹${n0(BS.goodwill)} cr is ${n0(BS.goodwill / BS.netWorth * 100)}% of net worth; ₹${n0(BS.mergerGoodwill)} cr arose on the INOX merger. The impairment test is the auditors' key audit matter and no impairment was identified at Mar-2025 or Mar-2026. A second weak year like FY25 would test it.`,
      'Comparatives: FY25 is restated for the sale of 4700BC (shown as a discontinued operation); FY24 is as first reported. Quarterly EBITDA after rent for five of the nine quarters we chart is as first presented.',
    ] },
    { callout: `**Accounting flag: AMBER.** ${MG.auditor} gave an unmodified opinion on FY26, and the company publishes its accounts both before and after Ind AS 116 every quarter. The amber is for a reported EBITDA that excludes ₹1,200 cr of rent, a headline FY26 profit that is nearly half one-off gain, and goodwill and deferred tax assets that together exceed 80% of net worth.` },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoters held ${OH.promoters}%: the INOX group through GFL Limited (${MG.promoters['GFL Limited (INOX group)']}%) and the Bijli family (Mr Ajay Bijli ${MG.promoters['Ajay Kumar Bijli']}%, Mr Sanjeev Kumar ${MG.promoters['Sanjeev Kumar']}%). Indian institutions held ${OH.dii}% (mutual funds ${OH.mutualFunds}%), foreign investors ${OH.fii}% and the public ${OH.public}%, across ${n0(OH.shareholders)} shareholders. Since Mar-2024 Indian institutions' share has gone from 40.2% to ${OH.dii}% and the public's from 15.1% to ${OH.public}%. In the September 2026 buyback the promoters tendered ${n0(BB.promotersBefore - BB.promotersAfter)} shares; their holding is ${BB.promoterPctAfter}% of the reduced share count (post-buyback announcement, 28-Sep-2026).` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Promoters and holders above 5% (31-Mar-2026)', head: ['Holder', '% of shares'], rows: OH.named.map(h => [h[0], n2(h[1])]), source: 'AR FY26. The Jun-2026 list of public holders above 1% was not collected.' } },
  { callout: '**Our read:** this is an institutionally owned company with two promoter groups who together hold just over a quarter. Three mutual fund schemes each hold more than 5% (21% together), against 17.2% for the INOX group and 10.3% for the Bijli family. Capital allocation over the last two years (debt first, then a buyback) is consistent with owners of that kind having a say.' },
] });

const SOWHAT = ['Institutions hold the balance; two groups must agree', 'Numbers can be relied on', 'High for a company that has paid no dividend since FY20', 'Debt repaid before growth; the first cash return in six years', 'Open until a fuller review or a regulator closes it', 'Rent, costs and cash can be tracked every quarter'];
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Two promoter groups, institutional owners and good disclosure; amber for pay and for an unresolved anonymous allegation',
  blocks: [
    { p: `Management: ${MG.md}; ${MG.ed}; ${MG.chairman}; ${MG.nonExec}; Chief Financial Officer ${MG.cfo}. Auditor: ${MG.auditor}. ${rup(MG.payRatio)}. ${rup(MG.dividend)}` },
    { verdicts: D.governance.scorecard.map(([a, fl, ev], i) => [a, fl === 'GREEN' ? 'Good' : fl === 'AMBER' ? 'Watch' : 'Weak', rup(ev), SOWHAT[i]]), head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; results presentations; post-buyback announcement (28-Sep-2026); Business Today (7-Sep-2026), quoting the company\'s clarification to the exchanges; GAM Research' },
    { h: 'The anonymous allegations of September 2026' },
    { p: `${rup(AL.reportWording)} The company's clarification to the exchanges, as quoted by Business Today that day, says: ${rup(AL.companyWording)} ${rup(AL.arWording)}. ${rup(AL.priceMove)}. Nothing in any filing or order establishes the allegation; we found no report of regulatory action dated on or before 30-Sep-2026. We have not read the original press report or the clarification itself, only Business Today's account of both.` },
    { callout: `**Overall: ${D.governance.flag}.** ${rup(AL.ourInference)} We do not adjust the forecasts or the multiple for it. The other amber items are ordinary: executive pay that is very high relative to the median employee, and control shared between two groups with 27.5% between them.` },
  ],
};

const WE = latest.filter(s => s.preEbitda || s.eps), lab = s => `${s.broker} (${+s.date.slice(8, 10)}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'][+s.date.slice(5, 7) - 1]})`;
const med = (k, y) => medOf(WE.map(s => s[k]?.[y]).filter(v => v != null)), cell = (s, k, y, f = n0) => (s[k]?.[y] != null ? f(s[k][y]) : '–');
const mPre28 = med('preEbitda', 'FY28E'), mEps28 = med('eps', 'FY28E'), mRev28 = med('revenue', 'FY28E');
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EBITDA after rent ₹${pre.map(n0).join(' / ')} cr; EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}`,
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} (admissions +${X.BL.admitsGrowth.join('% / +')}%, ticket price +${X.BL.atpGrowth.join('% / +')}%, food spend +${X.BL.sphGrowth.join('% / +')}%). Margin after rent ${lines.map(r => n1(r.m) + '%').join(' / ')} (FY26: ${f26.preMarginPct}%), which is a reported EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} once rent of ₹${X.rentAdd.map(v => n0(-v)).join(' / ')} cr is added back. Depreciation ₹{{F.dep.0|num}} / {{F.dep.1|num}} / {{F.dep.2|num}} cr (₹${n0(FY26.depreciation)} cr in FY26; ₹${n1(Q1.depreciation)} cr in Q1FY27). Finance cost ₹${AS.interest.join(' / ')} cr: lease interest ₹${LB.interest.join(' / ')} cr on a shrinking lease book and ₹${otherInt.join(' / ')} cr on borrowings, which the company can repay from cash flow even after the buyback. Other income ₹${AS.otherIncome.join(' / ')} cr. Tax ${TAX}%. No dividend: the parent has a retained-earnings deficit of ₹${n0(-BS.retainedEarningsStandalone)} cr. Net cash before leases reaches ₹${n0(X.bankNetCash[1])} cr by Mar-28E and ₹${n0(X.bankNetCash[2])} cr by Mar-29E if nothing more is returned.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY24', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (reported basis, before rent)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (history: incl. exceptional items and gains)', ref: 'fin.otherIncome' },
      { name: 'Net profit (owners)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹, post-buyback shares from FY26)', ref: 'fin.eps', fmt: 'n2' },
      { name: 'Capex (forecast incl. net new leases)', ref: 'fin.capex' }, { name: 'Free cash flow (forecast: after rent and new leases)', ref: 'fin.fcf' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', ...WE.map(lab)], rows: [
      ['Revenue FY27E (₹ cr)', '{{F.sales.0|num}}', ...WE.map(s => cell(s, 'revenue', 'FY27E'))], ['Revenue FY28E (₹ cr)', '{{F.sales.1|num}}', ...WE.map(s => cell(s, 'revenue', 'FY28E'))],
      ['EBITDA after rent FY27E (₹ cr)', n0(pre[0]), ...WE.map(s => cell(s, 'preEbitda', 'FY27E'))], ['EBITDA after rent FY28E (₹ cr)', n0(pre[1]), ...WE.map(s => cell(s, 'preEbitda', 'FY28E'))],
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', ...WE.map(s => cell(s, 'eps', 'FY27E', n1))], ['EPS FY28E (₹)', '{{F.eps.1|n2}}', ...WE.map(s => cell(s, 'eps', 'FY28E', n1))],
      { hl: true, cells: ['**GAM vs street median, FY28E EBITDA after rent**', `**${pc((pre[1] / mPre28 - 1) * 100)}**`, ...WE.map(() => '')] },
    ], source: 'Broker notes as dated (Motilal Oswal 26-Jul, Prabhudas Lilladher and ICICI Direct 27-Jul, JM Financial 31-Aug-2026); GAM Research. Notes dated before the buyback was approved (31-Aug-2026) are on the old share count, and some EPS are before Ind AS 116; ours are on the reported basis and post-buyback shares.' } },
    { callout: `**Where we differ:** not by much. Our FY28E revenue (₹{{F.sales.1|num}} cr) is ${n0(Math.abs(1 - F.sales[1] / mRev28) * 100)}% ${F.sales[1] < mRev28 ? 'below' : 'above'} the median of the four notes with estimates (₹${n0(mRev28)} cr) and our EBITDA after rent (₹${n0(pre[1])} cr) ${n0(Math.abs(1 - pre[1] / mPre28) * 100)}% ${pre[1] < mPre28 ? 'below' : 'above'} (₹${n0(mPre28)} cr; three notes, ₹1,240-1,395 cr). We assume a little less growth in visits than the street does. FY28E EPS of ₹{{F.eps.1|n2}} compares with a median of ₹${n1(mEps28)}. One point of occupancy is about ${n1(f26.admitsMn / f26.occupancyPct)} mn visits, ₹${n0(f26.admitsMn / f26.occupancyPct * f26.revenue / f26.admitsMn)} cr of revenue and roughly ₹${n0(f26.admitsMn / f26.occupancyPct * f26.revenue / f26.admitsMn * 0.71)} cr of EBITDA, or ₹${n0(f26.admitsMn / f26.occupancyPct * f26.revenue / f26.admitsMn * 0.71 * (1 - TAX / 100) / X.shares)} of EPS: the disagreement that matters is about films, and nobody can forecast those two years out.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
