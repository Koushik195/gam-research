// FSL report, part 3b: our forecasts (US$ build, P&L summary, other income and finance cost, GAM vs the street).
const X = require('./FSL.ctx');
const { F, A, AS, n0, n1, n2, pc1, b, eps, BUILD, QB, UB, FX, fxGrowth, avgGross, intRate, CASH_KEPT, Q1, FY26, GD, grossCash0, debt0, netCash0, shortDate, stEps, withEps, EPS26ADJ, cr } = X;
const gap = i => (eps[i] / stEps(['FY27E', 'FY28E', 'FY29E'][i]) - 1) * 100;
const brokerRow = s => [`${s.broker} (${shortDate(s.date)})`, n1(s.eps.FY27E), n1(s.eps.FY28E), s.eps.FY29E ? n1(s.eps.FY29E) : '–', s.sales ? `${n0(s.sales.FY27E)} / ${n0(s.sales.FY28E)}` : '–', s.ebitda ? `${n0(s.ebitda.FY27E)} / ${n0(s.ebitda.FY28E)}` : '–'];
const above = v => (v < 0 ? 'below' : 'above');

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: US$ revenue ${pc1(BUILD[0].usdGrowth)} in FY27E and 10% a year after; EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}; EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])}`,
  blocks: [
    { p: `We forecast US dollar revenue and convert it. **FY27E:** Q1 was US$${UB.q1Fy27UsdM}m; we add ${UB.qoqPct[0]}% a quarter for Q2-Q4 (Q1 was +${Q1.ccQoqPct}% QoQ in constant currency, with four large deals signed and the BPaaS programme winding down), giving US$${n0(BUILD[0].usd)}m (${pc1(BUILD[0].usdGrowth)} in US$; guidance ${GD.fy27CcGrowthPct.join('-')}% in constant currency). **FY28-29E:** +${UB.usdGrowthPct[1]}% a year, management's "double-digit" aspiration with no new acquisition. **Rupee:** ₹${FX.q2q4Fy27} per US$ for Q2-Q4FY27 (Q1 realised ₹${FX.q1Fy27}), ₹${FX.fy28} and ₹${FX.fy29} after (FY26 ₹${FX.fy26}); the weaker rupee alone adds ${n1(fxGrowth[0])}% to FY27E revenue. About 30% of revenue is in sterling, converted here through the US$ figure. **Margin:** Q1 EBITDA plus ${UB.marginQ2Q4Pct.join('% / ')}% for Q2-Q4, then {{F.ebitdaMargin.1|pct}} and {{F.ebitdaMargin.2|pct}} (about 40 bp a year, at the low end of management's 50-75 bp of EBIT a year). Below EBITDA: D&A ₹{{F.dep.0|num}} cr (Q1FY27 ₹${n0(cr(Q1.daMn))} cr a quarter, incl. right-of-use assets), finance cost ₹${n0(F.interest[0])} cr falling to ₹${n0(F.interest[2])} cr as debt is repaid, tax ${AS.taxRate[0]}% (guidance ${GD.fy27TaxPct_aug.join('-')}%), payout ${AS.payout[0]}%. Capex includes lease principal (₹{{F.capex.0|num}} cr in FY27E) because the engine has no separate lease line. No exceptional items are forecast.` },
    { exhibit: { type: 'table', title: 'FY27E built by quarter (US$ m; ₹ crore)', head: ['Quarter', 'Revenue (US$ m)', 'Revenue (₹ cr)', 'EBITDA (₹ cr)', 'EBITDA margin'], rows: [
      ...QB.map(([q, u, r, e]) => [q, n1(u), n0(r), n0(e), `${n1(e / r * 100)}%`]),
      { hl: true, cells: ['**FY27E**', `**${n0(BUILD[0].usd)}**`, '**{{F.sales.0|num}}**', '**{{F.ebitda.0|num}}**', '**{{F.ebitdaMargin.0|pct}}**'] },
    ], source: `Q1FY27 actual (company; Screener EBITDA identical); Q2-Q4 GAM estimates at ₹${FX.q2q4Fy27}/US$` } },
    { exhibit: { type: 'table', title: 'Revenue and EBITDA build (₹ crore unless stated)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], wide: [0], rows: [
      ['Revenue, US$ m (growth)', `${UB.fy26UsdM} (${pc1(FY26.usdGrowthPct)})`, ...BUILD.map(r => `${n0(r.usd)} (${pc1(r.usdGrowth)})`)],
      ['₹ per US$, realised (change)', String(FX.fy26), ...BUILD.map((r, i) => `${n2(r.fx)} (${pc1(fxGrowth[i])})`)],
      { hl: true, cells: ['**Revenue (= model)**', `**${n0(A.sales[b])}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
      ['Revenue growth (₹)', pc1((A.sales[b] / A.sales[b - 1] - 1) * 100), '{{F.salesGrowth.0|chg}}', '{{F.salesGrowth.1|chg}}', '{{F.salesGrowth.2|chg}}'],
      { hl: true, cells: ['**EBITDA (= model)**', `**${n0(A.ebitda[b])}**`, '**{{F.ebitda.0|num}}**', '**{{F.ebitda.1|num}}**', '**{{F.ebitda.2|num}}**'] },
      ['EBITDA margin (Screener basis)', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
    ], source: `Company (FY26 US$ revenue; company EBITDA ₹${n0(cr(FY26.ebitdaMn))} cr vs ₹${n0(A.ebitda[b])} cr on Screener); GAM Research estimates. The build is checked against model revenue and EBITDA in the authoring script.` } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda' }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income (actual years: incl. exceptional items)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n1' },
      { name: 'Free cash flow (forecasts: after lease principal)', ref: 'fin.fcf' }, { name: 'Cash and investments (forecasts: net of borrowings and leases)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: `Company, Screener.in, GAM Research estimates. FY26 profit and EPS are after ₹${n0(-cr(FY26.exceptionalMn))} cr of exceptional items (EPS before them ₹${n2(EPS26ADJ)}); FY27E EPS growth of {{F.epsGrowth.0|chg}} is on the reported ₹${X.EPS26} and ${pc1((eps[0] / EPS26ADJ - 1) * 100)} on EPS before exceptional items. Cash in actual years is gross (Screener); forecasts are net of borrowings and lease liabilities (₹${n0(debt0)} cr at Mar-2026), which is why they are negative.` } },
    { exhibit: { type: 'table', title: 'Other income and finance cost: built, not plugged (₹ crore)', head: ['', 'FY26 actual', 'FY27E', 'FY28E', 'FY29E'], wide: [0], rows: [
      ['Treasury income on net treasury (nil: net debt)', '–', '0', '0', '0'],
      ['Other income (interest on cash, fund gains, misc.)', n1(cr(FY26.otherIncomeMn)), '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      ['Average gross debt incl. leases (engine net debt + ₹385 cr cash)', 'n.c.', 'Q1 run-rate', n0(avgGross[0]), n0(avgGross[1])],
      ['Finance cost', n1(cr(FY26.financeCostMn)), ...F.interest.map(n0)],
      ['Implied rate on gross debt', 'n.c.', `Q1FY27 ₹${n1(cr(Q1.financeCostMn))} cr × 4`, `${n1(intRate[0])}%`, `${n1(intRate[1])}%`],
    ], source: `AR FY26 MD&A (other income ₹7.5 cr: interest ₹4.1 cr, mutual-fund gains ₹6.0 cr, forex loss ₹1.8 cr, misc. −₹0.9 cr); Q1FY27 results. Opening net treasury FY27E −₹${n0(Math.abs(netCash0))} cr = ₹${n0(grossCash0)} cr of cash and investments − ₹${n0(debt0)} cr of loans and leases (Screener basis). Hedge gains and losses sit in revenue, not other income. n.c. = not compiled.` } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['Source (date)', 'EPS FY27E', 'EPS FY28E', 'EPS FY29E', 'Revenue FY27E / FY28E (₹ cr)', 'EBITDA FY27E / FY28E (₹ cr)'], rows: [
      ['**GAM**', `**${n1(eps[0])}**`, `**${n1(eps[1])}**`, `**${n1(eps[2])}**`, '**{{F.sales.0|num}} / {{F.sales.1|num}}**', '**{{F.ebitda.0|num}} / {{F.ebitda.1|num}}**'],
      ...withEps.map(brokerRow),
      [`Median of the ${withEps.length}`, n1(stEps('FY27E')), n1(stEps('FY28E')), n1(stEps('FY29E')), '–', '–'],
    ], source: 'Emkay Global (7-Aug-2026 estimates; 30-Sep-2026 update kept the target), ICICI Direct (7-Aug-2026), Arihant Capital (13-Aug-2026) result notes; other brokers\' estimates not seen; GAM Research' } },
    { callout: `Our EPS is ${n1(Math.abs(gap(0)))}% ${above(gap(0))} the median of the notes we read for FY27E, ${n1(Math.abs(gap(1)))}% ${above(gap(1))} for FY28E and ${n1(Math.abs(gap(2)))}% ${above(gap(2))} for FY29E. Most of the gap is the rupee: ICICI Direct's FY27E revenue (₹${n0(X.ICI.sales.FY27E)} cr) is close to ours on US$, while we use ₹${FX.q2q4Fy27}-${FX.fy29} per US$ against the ~₹87-94 implied in the August notes. Our margins are close to Emkay's and ICICI Direct's (EBITDA ₹${n0(X.EMK.ebitda.FY28E)} cr and ₹${n0(X.ICI.ebitda.FY28E)} cr in FY28E vs our ₹${n0(F.ebitda[1])} cr on higher revenue). EPS growth from FY26 (before exceptional items) to FY29E is ${n1(X.epsCagrFwd)}% a year on our numbers.` },
  ],
};
module.exports = { forecasts };
