// Persistent report, part 3b: our forecasts (USD build, P&L summary, other-income build, GAM vs the street).
const X = require('./PERSISTENT.ctx2');
const { F, A, AS, n0, n1, b, eps, SEGS, SN, UB, usd, usdGrowth, fxGrowth, ebitM, OI_PARTS, OI_BUILD, Q1, q1Run, invIncFy26, miscFy26, OIP, cr, withEps, organic, avgEps, shortDate, EPS26ADJ, CONS } = X;
const sg = v => `${v >= 0 ? '+' : ''}${v}%`;
const ubRow = k => [SN[k], n0(UB.baseUsdM * UB.mixPct[k] / 100), ...[0, 1, 2].map(i => `${n0(usd[i][k])} (${sg(UB.growthPct[k][i])})`)];
const yld = AS.treasuryYield[0];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ~20% a year to FY29E, in line with the street; Nagarro left out`,
  blocks: [
    { p: `We build revenue in US dollars by unit (organic; Nagarro excluded until it closes) and convert at ₹${UB.inrPerUsd.join(' / ')} per dollar (FY26: ₹${UB.inrPerUsdFy26}), Persistent's effective rate including hedge results. EBIT margin is ${ebitM.map(m => n1(m)).join('% / ')}%: the wage hike and hiring weigh on FY27, scale helps a little after. Other income is built from treasury yield and itemised parts, not plugged: FY27E includes the Q1 FX loss (₹105 cr) and Q1's one-off credits; after that only treasury income and small items. Depreciation includes leases (capex = gross-block additions incl. right-of-use assets). Tax ${AS.taxRate[0]}%, payout ${AS.payout[0]}%. EPS is ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])}, +${n1((eps[0] / EPS26ADJ - 1) * 100)}% on FY26's ₹${n1(EPS26ADJ)} before the one-off, then +${n1((eps[1] / eps[0] - 1) * 100)}% and +${n1((eps[2] / eps[1] - 1) * 100)}%. Per-share figures are on Screener's issued-share basis (15.775 cr); Persistent's own EPS, net of ESOP-trust shares, runs ~1% higher.` },
    { exhibit: { type: 'table', title: 'US dollar revenue build (US$ m; growth in brackets)', head: ['Unit', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...SEGS.map(ubRow),
      { hl: true, cells: ['**Total US$ revenue**', `**${n0(UB.baseUsdM)}**`, ...usd.map((u, i) => `**${n0(u.tot)} (+${n1(usdGrowth[i])}%)**`)] },
      ['₹ per US$, effective (change)', String(UB.inrPerUsdFy26), ...UB.inrPerUsd.map((x, i) => `${x} (+${n1(fxGrowth[i])}%)`)],
      { hl: true, cells: ['**Revenue, ₹ crore (= model)**', `**${n0(A.sales[b])}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
    ], source: 'Persistent fact sheets (FY26 unit revenue); GAM Research. The build is checked against model revenue in the authoring script.' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBIT margin', ref: 'fin.ebitMargin', fmt: 'pct' }, { name: 'EBITDA', ref: 'fin.ebitda' },
      { name: 'Other income (actuals after exceptional items; forecasts incl. FX)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Free cash flow (forecasts after leases)', ref: 'fin.fcf' }, { name: 'Cash & investments (forecasts: net of leases)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: `Company, GAM Research estimates. FY26 actuals include the Labour Codes charge (EPS Rs${n1(EPS26ADJ)} before it). Cash is gross in actual years and net of lease liabilities in forecasts (engine convention).` } },
    { exhibit: { type: 'table', title: 'Other income: built, not plugged (₹ crore)', head: ['', 'FY26 actual', 'Q1FY27 actual', 'FY27E', 'FY28E', 'FY29E'], rows: [
      [`Treasury yield ${yld}% × opening net cash after leases`, `${n0(invIncFy26)} (interest ${n0(cr(OIP.interestDepositsRsM + OIP.interestOthersRsM))}, fund gains ${n0(cr(OIP.fvtplGainRsM))})`, `~${n0(q1Run)} (our run-rate)`, ...OI_BUILD.map(o => `${n0(o.tre)} (on ${n0(o.open)})`)],
      ['FX gain / (loss) (revaluation and hedge mark-to-market)', n0(cr(OIP.fxGainRsM)), String(n1(Q1.fxRsM / 10)), ...OI_PARTS.fx.map(n0)],
      ['Earn-out reversals and fund mark-to-market above run-rate', n0(cr(OIP.earnoutGainInMiscRsM)), `~${OI_PARTS.q1Credits[0]}`, ...OI_PARTS.q1Credits.map(n0)],
      ['Recurring small items (asset-sale gains, provisions written back, misc.)', n0(miscFy26), '~4', ...OI_PARTS.misc.map(n0)],
      ['Labour Codes charge (exceptional; netted into Screener other income)', '−89', '–', '–', '–', '–'],
      { hl: true, cells: ['**Total other income (engine basis)**', `**${n0(A.otherIncome[b])}**`, '**71 + FX (−105)**', '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'] },
    ], source: 'AR FY26 note 26 (other income Rs180.4 cr) and note 54 (earn-out remeasurement Rs14.0 cr); Q1FY27 fact sheet and call (FX loss Rs105.3 cr; other income net of finance cost Rs41.5 cr); Screener Q1FY27 other income Rs71 cr; GAM Research. Organic: the cash pile keeps growing because Nagarro is excluded.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['Broker (date)', 'EPS FY27E', 'EPS FY28E', 'Basis', 'Nagarro?'], rows: [
      ['**GAM**', `**${n1(eps[0])}**`, `**${n1(eps[1])}**`, '**Issued shares (Screener basis)**', '**No (sensitivity)**'],
      ...withEps.map(s => [`${s.broker} (${shortDate(s.date)})`, n1(s.eps.FY27E), n1(s.eps.FY28E), 'Company EPS (~1% above issued-share basis)', /ICICI Direct/.test(s.broker) ? 'Yes, in FY28E' : 'No']),
      { hl: true, cells: ['**Average, organic (PL, BOBCAPS)**', `**${n1(avgEps('FY27E', organic))}**`, `**${n1(avgEps('FY28E', organic))}**`, '', ''] },
      ['Consensus quoted by BOBCAPS (Aug-2026)', n1(CONS.FY27E), n1(CONS.FY28E), '', 'Mixed'],
    ], source: 'Broker Q1FY27 notes (PL 3-Aug, ICICI Direct 4-Aug, BOBCAPS 4-Aug 2026); MOSL cut FY27E EPS 4.5% for FX losses but its EPS was not in the summary we could read; GAM Research' } },
    { callout: `Our FY27E EPS (₹${n1(eps[0])}) is ${n1(Math.abs((eps[0] / avgEps('FY27E', organic) - 1) * 100))}% ${eps[0] < avgEps('FY27E', organic) ? 'below' : 'above'} the organic broker average and FY28E (₹${n1(eps[1])}) ${n1(Math.abs((eps[1] / avgEps('FY28E', organic) - 1) * 100))}% ${eps[1] < avgEps('FY28E', organic) ? 'below' : 'above'} it; on a like-for-like company-EPS basis the gaps narrow by ~1 point. We are not making a contrarian earnings call: the disagreement with the street is about the multiple, not the numbers.` },
  ],
};
module.exports = { forecasts };
