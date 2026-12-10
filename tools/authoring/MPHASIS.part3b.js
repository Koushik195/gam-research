// Mphasis report, part 3b: our forecasts (USD build by vertical with hedges, P&L summary, other-income build, GAM vs the street).
const X = require('./MPHASIS.ctx2');
const { F, A, AS, n0, n1, b, eps, VERT, VN, UB, usd, baseUsd, usdGrowth, fxGrowth, ebitM, OI_PARTS, OI_BUILD, Q1, q1Run, q1Credit, treIncFy26, OIP, cr, withEps, avgEps, shortDate, EPS26ADJ, CONS, grossCash0, debt0 } = X;
const sg = v => `${v >= 0 ? '+' : ''}${v}%`;
const ubRow = k => [VN[k], n0(UB.baseUsdM[k]), ...[0, 1, 2].map(i => `${n0(usd[i][k])} (${sg(UB.growthPct[k][i])})`)];
const yld = AS.treasuryYield[0];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: ~9% USD growth, EBIT ~15.1-15.5%, EPS +12% a year to FY29E; a little below the street on FY28E',
  blocks: [
    { p: `We build revenue in US dollars by vertical (gross, before hedges; all channels), convert at ₹${UB.inrPerUsdGross.join(' / ')} per dollar (FY26: ₹${UB.inrPerUsdGrossFy26}) and add hedge results, which Mphasis books in revenue: −₹${-UB.hedgeCr[0]} cr in FY27E as the book taken at lower rates rolls off (Q1 −₹83 cr), −₹${-UB.hedgeCr[1]} cr in FY28E, nil after. USD growth is ${usdGrowth.map(g => n1(g)).join('% / ')}% (guidance for FY27: high single to low double digit in constant currency). EBIT margin (Screener basis: EBITDA less depreciation, close to company EBIT) is ${ebitM.map(m => n1(m)).join('% / ')}%: FY27E carries TAP's earn-out, ramp-up costs and hedge losses but gets the weaker rupee; FY28E-29E sit near the middle of the 14.75-15.75% band. Depreciation includes leases and the amortisation of bought customer contracts (capex = gross-block additions including both). Other income is built from parts, not plugged. Tax ${AS.taxRate[0]}% / ${AS.taxRate[1]}% / ${AS.taxRate[2]}%, payout ${AS.payout[0]}%. EPS is ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])}: +${n1((eps[0] / EPS26ADJ - 1) * 100)}% on FY26's ₹${n1(EPS26ADJ)} before the one-off, then +${n1((eps[1] / eps[0] - 1) * 100)}% and +${n1((eps[2] / eps[1] - 1) * 100)}%.` },
    { exhibit: { type: 'table', title: 'US dollar revenue build (US$ m, gross; growth in brackets)', head: ['Vertical', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...VERT.map(ubRow),
      { hl: true, cells: ['**Total US$ revenue (gross)**', `**${n0(baseUsd)}**`, ...usd.map((u, i) => `**${n0(u.tot)} (+${n1(usdGrowth[i])}%)**`)] },
      ['₹ per US$, gross (change)', String(UB.inrPerUsdGrossFy26), ...UB.inrPerUsdGross.map((x, i) => `${x} (+${n1(fxGrowth[i])}%)`)],
      ['Hedge results in revenue (₹ crore)', String(UB.hedgeCrFy26), ...UB.hedgeCr.map(n0)],
      { hl: true, cells: ['**Revenue, ₹ crore (= model)**', `**${n0(A.sales[b])}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
    ], source: 'Q4FY26 deck (FY26 vertical revenue, US$ m; bars sum to 1,797 on rounding); FY26 and Q1FY27 results (hedge results); GAM Research. The build is checked against model revenue in the authoring script.' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBIT margin (Screener basis)', ref: 'fin.ebitMargin', fmt: 'pct' }, { name: 'EBITDA', ref: 'fin.ebitda' },
      { name: 'Other income (actuals after exceptional items)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n1' },
      { name: 'Free cash flow (forecasts after leases and contract purchases)', ref: 'fin.fcf' }, { name: 'Cash & investments (forecasts: net of borrowings and leases)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: `Company, GAM Research estimates. FY26 actuals include the Labour Codes charge (EPS Rs${n1(EPS26ADJ)} before it). Cash is gross in actual years and net of US borrowings and lease liabilities in forecasts (engine convention).` } },
    { exhibit: { type: 'table', title: 'Other income: built, not plugged (₹ crore)', head: ['', 'FY26 actual', 'Q1FY27 actual', 'FY27E', 'FY28E', 'FY29E'], rows: [
      [`Treasury yield ${yld}% × opening net cash (after borrowings and leases)`, `${n0(treIncFy26)} on gross cash (deposits ${n0(cr(OIP.interestDepositsRsM))}, bonds ${n0(cr(OIP.interestBondsRsM))}, fund gains ${n0(cr(OIP.fvtplGainRsM))})`, `~${n0(yld / 100 * grossCash0 / 4)} (our run-rate)`, ...OI_BUILD.map(o => `${n0(o.tre)} (on ${n0(o.open)})`)],
      [`Add-back: ${yld}% on borrowings and leases (₹${n0(debt0)} cr), whose cost sits in finance cost`, 'in the line above', 'in the line above', ...OI_PARTS.addBack.map(n0)],
      ['Other interest (security deposits, unwinding, other)', n0(cr(OIP.interestOthersRsM)), '~15', ...OI_PARTS.otherInterest.map(n0)],
      ['Interest on income-tax refunds', n0(cr(OIP.interestTaxRefundsRsM)), '~3', ...OI_PARTS.taxRefund.map(n0)],
      ['FX gain and other credits above run-rate', n0(cr(OIP.fxGainRsM)), `~${n0(q1Credit)}`, ...OI_PARTS.q1Fx.map(n0)],
      ['Asset-sale gains and miscellaneous', n0(cr(OIP.ppeGainRsM + OIP.miscRsM)), '~1', ...OI_PARTS.misc.map(n0)],
      ['Labour Codes charge (exceptional; netted into Screener other income)', '−36', '–', '–', '–', '–'],
      { hl: true, cells: ['**Total other income (engine basis)**', `**${n0(A.otherIncome[b])}**`, `**${n0(cr(Q1.otherIncomeRsM))}**`, '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'] },
    ], source: `AR FY26 other-income note (total Rs325.9 cr); FY26 results (exceptional item Rs35.5 cr); Q1FY27 results (other income Rs82.9 cr); GAM Research. Q1 run-rate of the recurring lines ~Rs${n0(q1Run)} cr; the rest (~Rs${n0(q1Credit)} cr) is treated as a one-off in FY27E. Interest on tax refunds (Rs39 cr in FY26) is lumpy; we keep Rs10 cr a year.` } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['Broker (date)', 'EPS FY27E', 'EPS FY28E', 'USD revenue FY27E (US$ m)', 'EBIT FY27E / FY28E'], rows: [
      ['**GAM**', `**${n1(eps[0])}**`, `**${n1(eps[1])}**`, `**${n0(usd[0].tot)}**`, `**${n1(ebitM[0])}% / ${n1(ebitM[1])}% (Screener basis)**`],
      ...withEps.map(s => [`${s.broker} (${shortDate(s.date)})`, n1(s.eps.FY27E), n1(s.eps.FY28E), s.usd?.FY27E ? n0(s.usd.FY27E) : 'n.d.', s.ebit ? `${s.ebit.FY27E}% / ${s.ebit.FY28E}%` : 'n.d.']),
      { hl: true, cells: ['**Average of the three**', `**${n1(avgEps('FY27E'))}**`, `**${n1(avgEps('FY28E'))}**`, '', ''] },
      ['Bloomberg consensus (quoted by BOBCAPS, 26-Jul-2026)', n1(CONS.FY27E), n1(CONS.FY28E), '', ''],
    ], source: 'Broker Q1FY27 notes (ICICI Direct and PL 24-Jul, BOBCAPS 26-Jul 2026); MOSL, Nuvama, Elara and JPMorgan EPS not in what we could read; GAM Research' } },
    { callout: `Our FY27E EPS (₹${n1(eps[0])}) is ${n1(Math.abs((eps[0] / avgEps('FY27E') - 1) * 100))}% ${eps[0] < avgEps('FY27E') ? 'below' : 'above'} the broker average and FY28E (₹${n1(eps[1])}) ${n1(Math.abs((eps[1] / avgEps('FY28E') - 1) * 100))}% ${eps[1] < avgEps('FY28E') ? 'below' : 'above'} it, but in line with the Bloomberg consensus (₹${n1(CONS.FY27E)} / ₹${n1(CONS.FY28E)}). The difference with ICICI Direct is margin (it has 16% EBIT in FY28E; we stay inside the band). We are not making a contrarian earnings call: the disagreement with the street is about the multiple.` },
  ],
};
module.exports = { forecasts };
