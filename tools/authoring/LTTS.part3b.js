// LTTS report, part 3b: our forecasts (USD build by segment, P&L summary, other-income build, GAM vs the street).
const X = require('./LTTS.ctx2');
const { F, A, AS, n0, n1, b, eps, SEGS, SN, UB, usd, baseUsd, usdGrowth, fxGrowth, ebitM, OI_PARTS, OI_BUILD, Q1, q1Tre, q1TreYield, treIncFy26, FY26, OIP, cr, withEps, avgEps, shortDate, EPS26ADJ, grossCash0, debt0, netCash0 } = X;
const sg = v => `${v >= 0 ? '+' : ''}${v}%`;
const ubRow = k => [SN[k], n0(UB.baseUsdM[k]), ...[0, 1, 2].map(i => `${n0(usd[i][k])} (${sg(UB.growthPct[k][i])})`)];
const yld = AS.treasuryYield[0];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: USD +${n1(usdGrowth[0])}% in FY27E then ~8%, EBIT ${n1(ebitM[0])}% to ${n1(ebitM[2])}%, EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])}; in line with the street`,
  blocks: [
    { p: `We build revenue in US dollars by segment (continuing operations) and convert at ₹${UB.inrPerUsd.join(' / ')} per dollar (FY26: ₹${UB.inrPerUsdFy26}; Q1FY27 ₹${Q1.inrRealised}). USD growth is ${usdGrowth.map(g => n1(g)).join('% / ')}%: in FY27 Sustainability grows double digit as guided, Mobility recovers slowly and Tech shrinks for the year even with growth from Q2, because Q1 started ${Math.abs(Q1.segments.tech.yoy)}% down. EBIT margin (Screener basis: EBITDA less depreciation) is ${ebitM.map(m => n1(m)).join('% / ')}%, below the 16-17% Lakshya band in every year; mid-16% is reached only as a Q4FY27 exit rate in our numbers. Other income is built from parts and stays low in FY27E because of hedge losses. Tax ${AS.taxRate[0]}%, payout ${AS.payout[0]}%. EPS grows ~${n1(X.epsCagrFwd)}% a year from FY26's ₹${n1(EPS26ADJ)} before one-offs (₹${FY26.epsContinuing} continuing), helped by the margin and by treasury income on a growing cash pile.` },
    { exhibit: { type: 'table', title: 'US dollar revenue build (US$ m, continuing operations; growth in brackets)', head: ['Segment', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...SEGS.map(ubRow),
      { hl: true, cells: ['**Total US$ revenue**', `**${n0(baseUsd)}**`, ...usd.map((u, i) => `**${n0(u.tot)} (+${n1(usdGrowth[i])}%)**`)] },
      ['₹ per US$, realised (change)', String(UB.inrPerUsdFy26), ...UB.inrPerUsd.map((x, i) => `${x} (+${n1(fxGrowth[i])}%)`)],
      { hl: true, cells: ['**Revenue, ₹ crore (= model)**', `**${n0(A.sales[b])}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
    ], source: 'FY26 USD revenue split by segment rupee shares (AR FY26); Q1FY27 release; GAM Research. The build is checked against model revenue in the authoring script.' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBIT margin (Screener basis)', ref: 'fin.ebitMargin', fmt: 'pct' }, { name: 'EBITDA', ref: 'fin.ebitda' },
      { name: 'Other income (gross; actuals after exceptional items, incl. SWC profit)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n1' },
      { name: 'Free cash flow (forecasts after leases)', ref: 'fin.fcf' }, { name: 'Cash & investments (forecasts: net of leases, incl. SWC proceeds)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: `Company, GAM Research estimates. FY24 includes SWC; FY25-26 revenue is continuing operations, but profit and EPS include SWC's discontinued profit and, in FY26, the exceptional items (EPS Rs${n1(EPS26ADJ)} before them). Forecasts are continuing operations. Cash is gross in actual years and net of lease liabilities in forecasts (engine convention). Dividend per share for actual years is Screener payout x EPS (declared: FY25 Rs55, FY26 Rs58).` } },
    { exhibit: { type: 'table', title: 'Other income: built, not plugged (₹ crore)', head: ['', 'FY26 actual', 'Q1FY27 actual', 'FY27E', 'FY28E', 'FY29E'], rows: [
      [`Treasury yield ${yld}% × opening net cash (after leases; FY27E incl. ₹452 cr SWC proceeds)`, `${n0(treIncFy26)} (company "investments" line; ${n1(treIncFy26 / ((2876 + 3546) / 2) * 100)}% on average cash)`, `${n1(q1Tre)} (${n1(q1TreYield)}% annualised)`, ...OI_BUILD.map(o => `${n0(o.tre)} (on ${n0(o.open)})`)],
      [`Add-back: ${yld}% on lease liabilities (₹${n0(debt0)} cr), whose interest sits in finance costs`, 'in the line above', 'in the line above', ...OI_PARTS.addBack.map(n0)],
      ['SWC proceeds earned nothing before Sep-2026 (5 months)', '–', '–', ...OI_PARTS.swcTiming.map(n0)],
      ['FX and hedge results (hedges at ~₹92.4 vs a ₹95-96 spot)', n0(cr(OIP.fxGainRsM)), n1(cr(Q1.oiFxRsM)), ...OI_PARTS.fxHedge.map(n0)],
      ['Other items before finance costs (miscellaneous income ₹87.4 cr in FY26, less asset-sale losses)', n1(cr(FY26.otherIncomeGrossRsM - FY26.companyOiSplit.investmentsRsM - FY26.companyOiSplit.fxRsM)), '~38 (net "others" ₹21.6 cr + ~₹16 cr finance costs)', ...OI_PARTS.misc.map(n0)],
      { hl: true, cells: ['**Total other income, gross (engine basis)**', `**${n0(cr(FY26.otherIncomeGrossRsM))}**`, '**~31 (net ₹14.7 cr + ~₹16 cr finance costs)**', '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'] },
      ['Less finance costs (leases, bill discounting)', n0(cr(FY26.financeCostRsM)), '~16', ...F.interest.map(n0)],
      { hl: true, cells: ['**Other income, net (company basis)**', `**${n0(cr(FY26.otherIncomeNetRsM))}**`, `**${n1(cr(Q1.otherIncomeNetRsM))}**`, ...OI_BUILD.map(o => `**${n0(o.net)}**`)] },
    ], source: `AR FY26 other-income note (gross Rs${n0(cr(FY26.otherIncomeGrossRsM))} cr; interest Rs${n0(cr(OIP.interestIncomeRsM))} cr, gains on investments Rs${n0(cr(OIP.gainOnSaleOfInvestmentsRsM))} cr); AR FY26 note 35 (hedges); Q1FY27 release and call; GAM Research. Screener's FY26 other income (Rs${n0(A.otherIncome[b])} cr) also nets the Rs72 cr exceptional items and adds SWC's Rs51 cr discontinued profit. Opening net cash FY27E Rs${n0(netCash0)} cr = Rs${n0(grossCash0)} cr gross + Rs452 cr SWC proceeds - Rs${n0(debt0)} cr leases.` } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['Broker (date)', 'EPS FY27E', 'EPS FY28E', 'USD revenue FY27E (US$ m)', 'EBIT FY27E / FY28E'], rows: [
      ['**GAM**', `**${n1(eps[0])}**`, `**${n1(eps[1])}**`, `**${n0(usd[0].tot)}**`, `**${n1(ebitM[0])}% / ${n1(ebitM[1])}% (Screener basis)**`],
      ...withEps.map(s => [`${s.broker} (${shortDate(s.date)})`, n1(s.eps.FY27E), n1(s.eps.FY28E), s.usd?.FY27E ? n0(s.usd.FY27E) : 'n.d.', s.ebit ? `${s.ebit.FY27E}% / ${s.ebit.FY28E}%` : 'n.d.']),
      { hl: true, cells: ['**Average of the two**', `**${n1(avgEps('FY27E'))}**`, `**${n1(avgEps('FY28E'))}**`, '', ''] },
      ['Arihant Capital (15-Jul-26)', 'n.d.', 'n.d.', 'n.d.', 'FY29E EPS ₹156.3'],
    ], source: 'Broker Q1FY27 notes (MOSL 14-Jul, PL and Arihant 15-Jul 2026); Nomura, InCred and Kotak EPS not in what we could read; no consensus figure available; GAM Research' } },
    { callout: `Our FY27E EPS (₹${n1(eps[0])}) is ${n1(Math.abs((eps[0] / avgEps('FY27E') - 1) * 100))}% ${eps[0] < avgEps('FY27E') ? 'below' : 'above'} the MOSL/PL average, mainly because we take the CFO at his word on other income (net ~₹${n0(OI_BUILD[0].net)} cr vs MOSL's ~₹108 cr) and model slightly lower revenue. FY28E (₹${n1(eps[1])}) is ${n1(Math.abs((eps[1] / avgEps('FY28E') - 1) * 100))}% ${eps[1] < avgEps('FY28E') ? 'below' : 'above'} it. We are not making a contrarian earnings call; the debate is the multiple.` },
  ],
};
module.exports = { forecasts };
