// LTM report, part 3b: our forecasts (USD build, P&L summary, other-income build, GAM vs the street).
const X = require('./LTM.ctx2');
const { F, A, AS, n0, n1, b, eps, SEGS, SN, UB, usd, usdGrowth, fxGrowth, ebitM, OI_PARTS, OI_BUILD, OIN, Q1, q1OiExGain, withEps, organic, avgEps, shortDate, EPS26ADJ, hedge12m } = X;
const sg = v => `${v >= 0 ? '+' : ''}${v}%`;
const ubRow = k => [SN[k], n0(UB.baseUsdM * UB.mixPct[k] / 100), ...[0, 1, 2].map(i => `${n0(usd[i][k])} (${sg(UB.growthPct[k][i])})`)];
const yld = AS.treasuryYield[0];

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: revenue +13% in FY27E, EPS only +3% on the adjusted base; hedge losses fade from FY28E',
  blocks: [
    { p: `We build revenue in US dollars by segment (organic; Randstad 360 excluded until it closes) and convert at ₹${UB.inrPerUsd.join(' / ')} per dollar (FY26: ₹${UB.inrPerUsdFy26}). EBIT margin is ${ebitM.map(m => n1(m)).join('% / ')}%. Other income is built from a ${yld}% treasury yield, lease and strategic-stake adjustments, small recurring items and our estimate of hedge losses (below). Tax ${AS.taxRate[0]}%, payout ${AS.payout[0]}%. Forecasts are before one-offs. Every assumption and our reasoning is in the Excel model's Assumptions sheet, which recalculates the target.` },
    { exhibit: { type: 'table', title: 'US dollar revenue build (US$ m; growth in brackets)', head: ['Segment', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...SEGS.map(ubRow),
      { hl: true, cells: ['**Total US$ revenue**', `**${n0(UB.baseUsdM)}**`, ...usd.map((u, i) => `**${n0(u.tot)} (+${n1(usdGrowth[i])}%)**`)] },
      ['₹ per US$ (change)', String(UB.inrPerUsdFy26), ...UB.inrPerUsd.map((x, i) => `${x} (+${n1(fxGrowth[i])}%)`)],
      { hl: true, cells: ['**Revenue, ₹ crore (= model)**', `**${n0(A.sales[b])}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
    ], source: 'LTM fact sheets (FY26 mix from the restated quarters); GAM Research. The build is checked against model revenue in the authoring script.' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBIT margin', ref: 'fin.ebitMargin', fmt: 'pct' }, { name: 'EBITDA', ref: 'fin.ebitda' },
      { name: 'Other income (actuals after FX and exceptional items)', ref: 'fin.otherIncome' },
      { name: 'Net profit (attributable)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash & investments (forecasts: net of leases)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: `Company, GAM Research estimates. FY26 actuals include the Labour Codes charge (EPS Rs${n1(EPS26ADJ)} before it); FY23 EPS growth is against FY22 EPS that is not comparable (old LTI share count). Cash is gross in actual years. Forecast EPS in model tables is rounded to the rupee.` } },
    { exhibit: { type: 'table', title: 'Other income: built, not plugged (₹ crore)', head: ['', 'FY26 actual', 'Q1FY27 actual', 'FY27E', 'FY28E', 'FY29E'], rows: [
      [`Treasury yield ${yld}% × opening net cash after leases`, `${n0(OIN.exFxFy26 - OIN.misc)} (interest and fund gains)`, '~324 (incl. misc.)', ...OI_BUILD.map(o => `${n0(o.tre)} (on ${n0(o.open)})`)],
      [`${yld}% on the cash that offsets lease liabilities`, '–', '–', ...OI_PARTS.leaseSlice.map(n0)],
      ['Strategic stakes in Screener investments (no yield)', '–', '–', ...OI_PARTS.strategic.map(n0)],
      ['Recurring other items (lease-modification gains, rent, misc.)', n0(OIN.misc), '–', ...OI_PARTS.misc.map(n0)],
      ['FX, incl. cash-flow hedge losses', n0(OIN.fx), n0(-Q1.fxLossCr), ...OI_PARTS.fx.map(n0)],
      ['One-offs (Voicing.AI gain; Labour Codes charge in exceptional items)', '–', n0(Q1.voicingGainCr), '–', '–', '–'],
      { hl: true, cells: ['**Total other income**', `**${n0(OIN.total)}**`, `**${n0(Q1.otherIncomeNetCr)}** (${n0(q1OiExGain)} ex gain)`, '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'] },
    ], source: `AR FY26 note 21 (other income) and note 19 VII (hedge reserve: -Rs1,746 cr after tax at Mar-26; ~Rs${n0(hedge12m)} cr pre-tax on contracts maturing within a year at Mar-26 rates); Q1FY27 fact sheet and call; GAM Research` } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['Broker (date)', 'EPS FY27E', 'EPS FY28E', 'USD revenue FY27E / FY28E', 'EBIT FY27E / FY28E', 'Randstad?'], rows: [
      ['**GAM**', `**${n1(eps[0])}**`, `**${n1(eps[1])}**`, `**${n0(usd[0].tot)} / ${n0(usd[1].tot)}**`, `**${n1(ebitM[0])}% / ${n1(ebitM[1])}%**`, '**No**'],
      ...withEps.map(s => [`${s.broker} (${shortDate(s.date)})`, n1(s.eps.FY27E), n1(s.eps.FY28E), s.usdM ? `${n0(s.usdM.FY27E)} / ${n0(s.usdM.FY28E)}` : '–', s.ebitPct ? `${s.ebitPct.FY27E}% / ${s.ebitPct.FY28E}%` : '–', s.randstad ? 'Yes' : 'No']),
      { hl: true, cells: ['**Average, all five**', `**${n1(avgEps('FY27E'))}**`, `**${n1(avgEps('FY28E'))}**`, '', '', ''] },
      ['Average, organic only (MOSL, PL, Emkay)', n1(avgEps('FY27E', organic)), n1(avgEps('FY28E', organic)), '', '', 'No'],
    ], source: 'Broker Q1FY27 notes (PDFs, 12-29 Jul-2026); GAM Research' } },
    { callout: `Our FY27E EPS (₹${n1(eps[0])}) is ${n1(Math.abs((eps[0] / avgEps('FY27E', organic) - 1) * 100))}% below the organic broker average and FY28E (₹${n1(eps[1])}) ${n1(Math.abs((eps[1] / avgEps('FY28E', organic) - 1) * 100))}% below. Operating forecasts are close to the street (EBIT ${n1(ebitM[0])}% vs MOSL and Emkay 16.0%); almost all the gap is other income: we put FY27E at ~₹${n0(OI_BUILD[0].total)} cr after ~₹${n0(Math.abs(OI_PARTS.fx[0]))} cr of hedge losses, where Emkay has ₹1,076 cr and MOSL ₹831 cr net of finance costs. If hedge losses ran only at half our estimate, FY27E EPS would be ~₹${n1(eps[0] + Math.abs(OI_PARTS.fx[0]) / 2 * (1 - AS.taxRate[0] / 100) / F.shares)}. EPS compounds ~${n1(X.epsCagrFwd)}% a year over FY26-29E from the ₹${n1(EPS26ADJ)} adjusted base, back-loaded: +${n1((eps[0] / EPS26ADJ - 1) * 100)}% in FY27E, then +${n1((eps[1] / eps[0] - 1) * 100)}% and +${n1((eps[2] / eps[1] - 1) * 100)}%.` },
  ],
};

module.exports = { forecasts };
