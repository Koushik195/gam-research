// BSOFT report, part 3b: our forecasts (USD build by vertical, P&L summary, other-income build, GAM vs the street).
const X = require('./BSOFT.ctx');
const { F, A, AS, n0, n1, b, eps, SEGS, SN, UB, usd, baseUsd, usdGrowth, fxGrowth, ebitM, OI_PARTS, OI_BUILD, Q1, FY26, FY25, OI26, OI25, treInc26, avgTre26, yld26, EPS26ADJ, grossCash0, debt0, netCash0, shortDate, stAvg } = X;
const sg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v)}%`, sg1 = v => `${v >= 0 ? '+' : '−'}${n1(Math.abs(v))}%`;
const ubRow = k => [SN[k], n1(UB.baseUsdM[k]), ...[0, 1, 2].map(i => `${n1(usd[i][k])} (${sg(UB.growthPct[k][i])})`)];
const yld = AS.treasuryYield[0];
const gap = y => (eps[{ FY27E: 0, FY28E: 1, FY29E: 2 }[y]] / stAvg(y) - 1) * 100;
const mg = s => (s.ebitdaPct ? `EBITDA ${s.ebitdaPct.FY27E}% / ${s.ebitdaPct.FY28E}%` : '–');
const brokerRow = s => [`${s.broker} (${shortDate(s.date)})`, n1(s.eps.FY27E), n1(s.eps.FY28E), s.eps.FY29E ? n1(s.eps.FY29E) : '–', s.salesCr ? n0(s.salesCr.FY27E) : s.usdRevM ? `US$${s.usdRevM.FY27E} m` : '–', mg(s)];
const tre = OI26.deposits + OI26.mfGains + OI26.fvGains, tre25 = OI25.deposits + OI25.mfGains + OI25.fvGains;

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: US$ revenue ${sg1(usdGrowth[0])} in FY27E then ${sg1(usdGrowth[1])} and ${sg1(usdGrowth[2])}; EBITDA margin ${AS.ebitdaMargin.join('% / ')}%; EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])}, a little below the street`,
  blocks: [
    { p: `We build revenue in US dollars for the four verticals and convert at ₹${UB.inrPerUsd.join(' / ')} per dollar (FY26: ₹${UB.inrPerUsdFy26}). FY27E starts from Q1FY27's US$${Q1.usdRevM} m and adds about 1% a quarter: Manufacturing ${sg(UB.growthPct.mfg[0])}, BFSI ${sg(UB.growthPct.bfsi[0])}, E&U ${sg(UB.growthPct.eu[0])}, LSS ${sg(UB.growthPct.lss[0])}, for US$${n1(usd[0].tot)} m (${sg1(usdGrowth[0])}). Rupee revenue still rises ${sg1(X.F.salesGrowth[0])} because the rupee averages ~${n1(fxGrowth[0])}% weaker than in FY26. FY28E-29E assume the bigger sales team and the Q3FY26-Q1FY27 bookings convert slowly: ${sg1(usdGrowth[1])} and ${sg1(usdGrowth[2])} in US$, still well below mid-cap peers. EBITDA margin {{F.ebitdaMargin.0|pct}} in FY27E (Q1 16.1%, wage hike in Q2), {{F.ebitdaMargin.1|pct}} and {{F.ebitdaMargin.2|pct}} after. Tax ${AS.taxRate[0]}% (guided 29-30%), payout ${AS.payout[0]}%, no buyback.` },
    { exhibit: { type: 'table', title: 'US dollar revenue build (US$ m; growth in brackets)', head: ['Vertical', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...SEGS.map(ubRow),
      { hl: true, cells: ['**Total US$ revenue**', `**${n1(baseUsd)}**`, ...usd.map((u, i) => `**${n1(u.tot)} (${sg1(usdGrowth[i])})**`)] },
      ['₹ per US$, realised (change)', String(UB.inrPerUsdFy26), ...UB.inrPerUsd.map((x, i) => `${x} (${sg1(fxGrowth[i])})`)],
      { hl: true, cells: ['**Revenue, ₹ crore (= model)**', `**${n0(A.sales[b])}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
    ], source: 'FY26 US$597.5 m split by the FY26 vertical mix (AR FY26); GAM Research. Checked against model revenue in the authoring script.' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (FY23 after the Invacare provision)', ref: 'fin.ebitda' }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income (FY26 after the Labour Codes charge)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n1' },
      { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash and investments (forecasts: net of lease liabilities)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: `Company, GAM Research estimates. FY26 profit and EPS are after the Labour Codes charge and the one-time US tax provision (adjusted EPS Rs${n1(EPS26ADJ)}); FY23 after the Rs151 cr Invacare provision. Dividend per share for actual years is Screener payout x EPS; declared Rs6.50 for FY25 and FY26.` } },
    { exhibit: { type: 'table', title: 'Other income: built, not plugged (₹ crore)', head: ['', 'FY25 actual', 'FY26 actual', 'FY27E', 'FY28E', 'FY29E'], rows: [
      [`Treasury: ${yld}% × opening net cash (cash + investments − lease liabilities)`, `${n1(tre25)}`, `${n1(tre)} (${n1(yld26)}% on ₹${n0(avgTre26)} cr average)`, ...OI_BUILD.map(o => `${n0(o.tre)} (on ${n0(o.open)})`)],
      ['Other interest (finance-lease receivable, tax refunds)', n1(OI25.otherInterest), n1(OI26.otherInterest), ...OI_PARTS.otherInterest.map(n1)],
      ['Insurance claims and miscellaneous', n1(OI25.insurance + OI25.misc), n1(OI26.insurance + OI26.misc), ...OI_PARTS.misc.map(n1)],
      ['Gain on asset sales (not repeated)', n1(OI25.ppeGain), n1(OI26.ppeGain), '0', '0', '0'],
      ['FX gain / (loss) on hedges and revaluation', n1(OI25.fx), n1(OI26.fx), ...OI_PARTS.fx.map(n1)],
      { hl: true, cells: ['**Total other income**', `**${n1(OI25.total)}**`, `**${n1(OI26.total)}**`, '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'] },
      ['Less finance costs (mostly leases)', n1(A.interest[b - 1]), n1(FY26.financeCostCr), ...F.interest.map(n1)],
    ], source: `AR FY26 note 24 (₹ m converted to ₹ cr). Treasury = bank-deposit interest + gains on MFs/bonds + fair-value gains. Opening net cash FY27E Rs${n0(netCash0)} cr = Rs${n0(grossCash0)} cr cash and investments - Rs${n0(debt0)} cr borrowings and leases (Screener, Mar-26). Q1FY27 other income Rs${Q1.otherIncomeCr} cr (Rs${Q1.otherIncomeCr * 4} cr annualised). Screener's FY26 other income (Rs${n0(A.otherIncome[b])} cr) is after netting the Rs40.7 cr exceptional charge.` } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['Source (date)', 'EPS FY27E', 'EPS FY28E', 'EPS FY29E', 'Revenue FY27E', 'Margins FY27E / FY28E'], rows: [
      ['**GAM**', `**${n1(eps[0])}**`, `**${n1(eps[1])}**`, `**${n1(eps[2])}**`, '**₹{{F.sales.0|num}} cr**', `**EBITDA ${AS.ebitdaMargin[0]}% / ${AS.ebitdaMargin[1]}%**`],
      ...X.withEps.map(brokerRow),
      ['Average of the brokers', n1(stAvg('FY27E')), n1(stAvg('FY28E')), n1(stAvg('FY29E')), '–', '–'],
    ], source: 'Emkay, ICICI Direct and BOB Capital notes (29-Jul-2026); Arihant (5-Aug-2026); IDBI Capital estimates not available; GAM Research' } },
    { callout: `Our FY27E EPS (₹${n1(eps[0])}) is ${n1(Math.abs(gap('FY27E')))}% ${gap('FY27E') < 0 ? 'below' : 'above'} the street average and FY28E (₹${n1(eps[1])}) ${n1(Math.abs(gap('FY28E')))}% ${gap('FY28E') < 0 ? 'below' : 'above'}. Revenue is in line (₹{{F.sales.0|num}} cr vs ₹5,493-5,582 cr) and so is the margin; the small gap comes mostly from Arihant's faster growth (US$ revenue +7% in FY28E) and from our full ${AS.taxRate[0]}% tax rate in every year. We are not making a contrarian earnings call; the debate is the multiple.` },
  ],
};
module.exports = { forecasts };
