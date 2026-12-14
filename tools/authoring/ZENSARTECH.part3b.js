// ZENSARTECH report, part 3b: our forecasts (USD build by vertical, P&L summary, other-income build, GAM vs the street).
const X = require('./ZENSARTECH.ctx');
const { F, A, AS, n0, n1, b, eps, SEGS, SN, UB, usd, baseUsd, usdGrowth, fxGrowth, ebitM, OI_PARTS, OI_BUILD, Q1, FY26, FY25, op, treIncFy26, tre25, tre26, avgTre26, yld26, miscFy26, EPS26ADJ, grossCash0, debt0, OT, netCash0, shortDate, stEps, D, EX } = X;
const sg = v => `${v >= 0 ? '+' : ''}${v}%`;
const ubRow = k => [SN[k], n1(UB.baseUsdM[k]), ...[0, 1, 2].map(i => `${n1(usd[i][k])} (${sg(UB.growthPct[k][i])})`)];
const yld = AS.treasuryYield[0];
const gap = y => (eps[y === 'FY27E' ? 0 : 1] / stEps(y) - 1) * 100;
const mg = s => [s.ebitdaPct ? `EBITDA ${s.ebitdaPct.FY27E}% / ${s.ebitdaPct.FY28E}%` : null, s.ebitPct ? `EBIT ${s.ebitPct.FY27E}% / ${s.ebitPct.FY28E}%` : null].filter(Boolean).join('; ');
const brokerRow = s => [`${s.broker} (${shortDate(s.date)})`, n1(s.eps.FY27E), n1(s.eps.FY28E), s.eps.FY29E ? n1(s.eps.FY29E) : '–', s.usd ? `${s.usd.FY27E} / ${s.usd.FY28E}` : '–', s.sales ? n0(s.sales.FY27E) : '–', mg(s)];
const cons = D.street.consensus;

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: USD +${n1(usdGrowth[0])}% in FY27E, then +${n1(usdGrowth[1])}% and +${n1(usdGrowth[2])}%; EBITDA margin ${AS.ebitdaMargin.join('% / ')}%; EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])}, ${n1(Math.abs(gap('FY28E')))}% below the street for FY28E`,
  blocks: [
    { p: `We build revenue in US dollars for the four verticals and convert at ₹${UB.inrPerUsd.join(' / ')} per dollar (FY26: ₹${UB.inrPerUsdFy26}; Q1FY27 ₹${Q1.inrPerUsdAvg}; ₹95.81 at the 30-Sep-2026 close). FY27E by quarter: BFS rises from $77.8m (Q1) to ~$84.5m (Q4) as the mega deal reaches full volume; MCS stays near $40m a quarter; TMT drifts to ~$24.6m as the largest client keeps cutting; HLS edges up from $16.0m to ~$16.6m. That is $${n1(usd[0].tot)}m, +${n1(usdGrowth[0])}% (BOB and MOSL $656m). FY28E +${n1(usdGrowth[1])}% (a full year of the deal; TMT −3%, MCS +2.5%, HLS +4%) and FY29E +${n1(usdGrowth[2])}%. EBITDA margin ${AS.ebitdaMargin[0]}% in FY27E (Q2-Q3 ~14.4%: the deal start-up and travel costs that cost 350 bp in Q1 fade, but Q1's 130 bp bonus reversal does not repeat; Q4 ~15.4%), ${AS.ebitdaMargin[1]}% and ${AS.ebitdaMargin[2]}% after. D&A rises to ~₹{{F.dep.0|num}} cr as the ₹175 cr of deal software is amortised; tax 25%; payout 45%.` },
    { exhibit: { type: 'table', title: 'US dollar revenue build (US$ m; growth in brackets)', head: ['Vertical', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...SEGS.map(ubRow),
      { hl: true, cells: ['**Total US$ revenue**', `**${n1(baseUsd)}**`, ...usd.map((u, i) => `**${n1(u.tot)} (+${n1(usdGrowth[i])}%)**`)] },
      ['₹ per US$, realised (change)', String(UB.inrPerUsdFy26), ...UB.inrPerUsd.map((x, i) => `${x} (+${n1(fxGrowth[i])}%)`)],
      { hl: true, cells: ['**Revenue, ₹ crore (= model)**', `**${n0(A.sales[b])}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
    ], source: 'FY26 USD revenue $643.7m split by the reported FY26 vertical mix (Q4FY26 presentation); GAM Research. Checked against model revenue in the authoring script.' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda' }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income (incl. FX; FY26 after the Labour Codes charge)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n1' },
      { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (forecasts: incl. >12-month deposits, net of leases)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: `Company, GAM Research estimates. FY26 profit and EPS are after the Rs${EX.labourCodesCr} cr Labour Codes charge (EPS Rs${n1(EPS26ADJ)} before it). Cash in actual years is Screener cash and investments (excl. Rs${n0(OT)} cr of deposits over 12 months); forecasts include them and are net of lease liabilities. Dividend per share for actual years is Screener payout x EPS; declared Rs9 / Rs13 / Rs15 for FY24-26. FY27E capex includes the Rs177.6 cr owed for the deal software.` } },
    { exhibit: { type: 'table', title: 'Other income: built, not plugged (₹ crore)', head: ['', 'FY26 actual', 'FY27E', 'FY28E', 'FY29E'], rows: [
      [`Treasury yield ${AS.treasuryYield.join('% / ')}% × opening net treasury (cash + investments + >12-month deposits − lease liabilities)`, `${n1(treIncFy26)} (${n1(yld26)}% on ₹${n0(avgTre26)} cr average)`, ...OI_BUILD.map(o => `${n0(o.tre)} (on ${n0(o.open)})`)],
      [`Add-back: ~${yld}% on lease liabilities (₹${n0(debt0)} cr) netted off above`, 'in the line above', ...OI_PARTS.addBack.map(n0)],
      ['Exchange gain (receivables revaluation, hedges)', n1(op.fx), ...OI_PARTS.fx.map(n0)],
      ['Miscellaneous income and other interest', n1(op.misc + op.otherInterest), ...OI_PARTS.misc.map(n0)],
      ['Provisions written back (mostly lease terminations)', n1(op.provisionsWrittenBack), ...OI_PARTS.writeBacks.map(n0)],
      ['Earn-out fair-value gain, asset sales (not carried)', n1(op.earnoutFvGain + op.assetSale), '0', '0', '0'],
      { hl: true, cells: ['**Total other income**', `**${n1(op.total)}** (Screener: ₹${n0(A.otherIncome[b])} cr after the one-off)`, '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'] },
      ['Less finance costs (mostly lease interest)', n1(FY26.interestCr), ...F.interest.map(n0)],
      { hl: true, cells: ['**Net**', `**${n1(op.total - FY26.interestCr)}**`, ...OI_BUILD.map(o => `**${n0(o.net)}**`)] },
    ], source: `AR FY26 other-income note (Rs${n1(op.total)} cr incl. FX: bank interest Rs${op.bankInterest} cr, amortised-cost interest Rs${op.amortisedInterest} cr, FVTPL gains Rs${op.fvtplGain} cr, amortised-cost income Rs${op.amortisedIncome} cr, profit on sale of investments Rs${op.saleOfInvestments} cr; FY25 Rs${n1(FY25.otherIncomeParts.total)} cr incl. an FX loss of Rs36.0 cr). Treasury Rs${n0(tre25)} cr (Mar-25) and Rs${n0(tre26)} cr (Mar-26). Opening net treasury FY27E Rs${n0(netCash0)} cr = Rs${n0(grossCash0)} cr + Rs${n0(OT)} cr deposits over 12 months - Rs${n0(debt0)} cr leases. Q1FY27: other income Rs${Q1.otherIncomeCr} cr + FX Rs${Q1.fxGainCr} cr (~Rs229 cr annualised).` } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['Source (date)', 'EPS FY27E', 'EPS FY28E', 'EPS FY29E', 'USD revenue FY27E / FY28E ($m)', 'Revenue FY27E (₹ cr)', 'Margins FY27E / FY28E'], rows: [
      ['**GAM**', `**${n1(eps[0])}**`, `**${n1(eps[1])}**`, `**${n1(eps[2])}**`, `**${n0(usd[0].tot)} / ${n0(usd[1].tot)}**`, '**{{F.sales.0|num}}**', `**EBITDA ${AS.ebitdaMargin[0]}% / ${AS.ebitdaMargin[1]}%; EBIT ${n1(ebitM[0])}% / ${n1(ebitM[1])}%**`],
      ...X.withEps.map(brokerRow),
      [`Median of the ${X.withEps.length}`, n1(stEps('FY27E')), n1(stEps('FY28E')), '–', '–', '–', '–'],
      ['Bloomberg consensus (quoted by BOB, 30-Jul-26)', n1(cons.epsFY27E), n1(cons.epsFY28E), '–', '–', '–', '–'],
    ], source: 'BOB Capital Markets, Motilal Oswal and Choice notes (30-Jul-2026); consensus as quoted by BOB; IDBI Capital, Antique and Axis estimates not seen; GAM Research' } },
    { callout: `Our FY27E EPS (₹${n1(eps[0])}) is ${n1(Math.abs(gap('FY27E')))}% below the median of the three notes we read and FY28E (₹${n1(eps[1])}) ${n1(Math.abs(gap('FY28E')))}% below (and ${n1(Math.abs((eps[1] / cons.epsFY28E - 1) * 100))}% below the ₹${cons.epsFY28E} consensus). Our rupee revenue is in line; the gap is growth after FY27 (we have +${n1(usdGrowth[1])}% USD growth in FY28E vs Motilal Oswal +${n1((694 / 656 - 1) * 100)}% and BOB +${n1((680 / 656 - 1) * 100)}%) and margin (EBITDA ${AS.ebitdaMargin[1]}% in FY28E vs Motilal Oswal's 16.4%). We sit next to BOB on earnings; we differ from BOB on the multiple.` },
  ],
};
module.exports = { forecasts };
