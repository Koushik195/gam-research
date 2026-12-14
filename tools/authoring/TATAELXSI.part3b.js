// TATAELXSI report, part 3b: our forecasts (USD build by vertical, P&L summary, other-income build, GAM vs the street).
const X = require('./TATAELXSI.ctx');
const { F, A, AS, n0, n1, b, eps, SEGS, SN, UB, usd, baseUsd, usdGrowth, fxGrowth, ebitM, OI_PARTS, OI_BUILD, Q1, FY26, op, treIncFy26, tre25, tre26, avgTre26, yld26, miscFy26, EPS26ADJ, grossCash0, debt0, OT, netCash0, ST, shortDate, stEps } = X;
const sg = v => `${v >= 0 ? '+' : ''}${v}%`;
const ubRow = k => [SN[k], n0(UB.baseUsdM[k]), ...[0, 1, 2].map(i => `${n0(usd[i][k])} (${sg(UB.growthPct[k][i])})`)];
const yld = AS.treasuryYield[0];
const gap = y => (eps[y === 'FY27E' ? 0 : 1] / stEps(y) - 1) * 100;
const brokerRow = s => [`${s.broker} (${shortDate(s.date)})`, n1(s.eps.FY27E), n1(s.eps.FY28E), s.eps.FY29E ? n1(s.eps.FY29E) : '–', s.sales ? n0(s.sales.FY27E) : '–', s.ebit ? `EBIT ${s.ebit.FY27E}% / ${s.ebit.FY28E}%` : `EBITDA ${s.ebitda.FY27E}% / ${s.ebitda.FY28E}%`];

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: USD +${n1(usdGrowth[0])}% in FY27E then ~8%, EBITDA margin ${AS.ebitdaMargin.join('% / ')}%, EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])}; ${n1(Math.abs(gap('FY28E')))}% below the street for FY28E`,
  blocks: [
    { p: `We build revenue in US dollars for the three verticals plus others and convert at ₹${UB.inrPerUsd.join(' / ')} per dollar (FY26: ₹${UB.inrPerUsdFy26}). FY27E: Transportation +${UB.growthPct.transport[0]}% (Q1 was −0.4% QoQ; JLR steady, Germany weak, US and Asian deals ramping), Media & Communications +${UB.growthPct.mc[0]}% (consolidation deals), Healthcare −${Math.abs(UB.growthPct.hls[0])}% (Q1 annualises at about −15%; we assume the delayed deals start in H2) and others +${UB.growthPct.other[0]}%: US$${n0(usd[0].tot)} m, +${n1(usdGrowth[0])}%, below management's "high single digit". From FY28E ~8% a year as SDV deals ramp and Europe stabilises (street US$477 m for FY28E). EBITDA margin rises from ${FY26.ebitdaPct}% (FY26) to ${AS.ebitdaMargin[0]}% in FY27E (Q1 ${Q1.ebitdaPct}%, one-offs fade, wage hike in Q2) and ${AS.ebitdaMargin[2]}% by FY29E, still ~5.5 pts below FY24. EPS grows from ₹${n1(EPS26ADJ)} (FY26 before the one-off) to ₹${n1(eps[2])}, ~${n1(X.epsCagrFwd)}% a year. Each 1% move in the rupee changes revenue by ~0.8% (about 82% is billed abroad).` },
    { exhibit: { type: 'table', title: 'US dollar revenue build (US$ m; growth in brackets)', head: ['Vertical', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...SEGS.map(ubRow),
      { hl: true, cells: ['**Total US$ revenue**', `**${n0(baseUsd)}**`, ...usd.map((u, i) => `**${n0(u.tot)} (+${n1(usdGrowth[i])}%)**`)] },
      ['₹ per US$, realised (change)', String(UB.inrPerUsdFy26), ...UB.inrPerUsd.map((x, i) => `${x} (+${n1(fxGrowth[i])}%)`)],
      { hl: true, cells: ['**Revenue, ₹ crore (= model)**', `**${n0(A.sales[b])}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
    ], source: 'FY26 USD revenue US$424 m (PL, ICICI Securities) split by the reported vertical mix (AR FY26, Q4FY26 presentation); others = Others + System Integration & Support; GAM Research. Checked against model revenue in the authoring script.' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda' }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income (FY26 after the Labour Codes charge)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n1' },
      { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (forecasts: incl. >12-month deposits, net of leases)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: `Company, GAM Research estimates. FY26 profit and EPS are after the Rs${EX()} cr Labour Codes charge (EPS Rs${n1(EPS26ADJ)} before it). Cash in actual years is Screener cash and bank balances (excl. Rs${n0(OT)} cr of deposits over 12 months); forecasts include them and are net of lease liabilities. Dividend per share for actual years is Screener payout x EPS; declared Rs70 / Rs75 / Rs75 for FY24-26. Payout 64% in FY27E (keeps ~Rs75), 60% after.` } },
    { exhibit: { type: 'table', title: 'Other income: built, not plugged (₹ crore)', head: ['', 'FY26 actual', 'FY27E', 'FY28E', 'FY29E'], rows: [
      [`Treasury yield ${yld}% × opening net cash (cash + bank deposits incl. >12 months − lease liabilities)`, `${n1(treIncFy26)} (deposit interest; ${n1(yld26)}% on ₹${n0(avgTre26)} cr average)`, ...OI_BUILD.map(o => `${n0(o.tre)} (on ${n0(o.open)})`)],
      [`Add-back: ${yld}% on lease liabilities (₹${n0(debt0)} cr), whose cost sits in finance costs`, 'in the line above', ...OI_PARTS.addBack.map(n0)],
      ['FX gains (receivables revaluation, hedges)', n1(op.fxGain), ...OI_PARTS.fx.map(n0)],
      ['Export incentives and R&D credits (incl. UK R&D credit)', n1(op.incentives), ...OI_PARTS.incentives.map(n0)],
      ['Tax-refund interest, miscellaneous, asset sales, fair-value changes', n1(miscFy26), ...OI_PARTS.misc.map(n0)],
      { hl: true, cells: ['**Total other income**', `**${n0(op.total)}** (Screener: ₹${n0(A.otherIncome[b])} cr after the one-off)`, '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'] },
      ['Less finance costs (leases)', n0(A.interest[b]), ...F.interest.map(n0)],
      { hl: true, cells: ['**Net**', `**${n0(op.total - A.interest[b])}**`, ...OI_BUILD.map(o => `**${n0(o.net)}**`)] },
    ], source: `AR FY26 other-income note (Rs${n1(op.total)} cr: deposit interest Rs${n1(op.bankInterest)} cr, other interest Rs${n1(op.amortisedInterest)} cr, tax-refund interest Rs${n1(op.itRefundInterest)} cr, FX Rs${n1(op.fxGain)} cr, incentives Rs${n1(op.incentives)} cr, fair-value loss Rs${n1(-op.fvtpl)} cr, other Rs${n1(op.misc + op.assetSaleGain)} cr); company treasury return 6.70% (FY26) vs 7.15% (FY25). Treasury Rs${n0(tre25)} cr (Mar-25) and Rs${n0(tre26)} cr (Mar-26). Opening net cash FY27E Rs${n0(netCash0)} cr = Rs${n0(grossCash0)} cr + Rs${n0(OT)} cr deposits over 12 months - Rs${n0(debt0)} cr leases. Q1FY27 other income Rs${Q1.otherIncomeCr} cr (~Rs166 cr annualised, before the ~Rs467 cr dividend paid in Jun-Jul 2026).` } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['Source (date)', 'EPS FY27E', 'EPS FY28E', 'EPS FY29E', 'Revenue FY27E (₹ cr)', 'Margins FY27E / FY28E'], rows: [
      ['**GAM**', `**${n1(eps[0])}**`, `**${n1(eps[1])}**`, `**${n1(eps[2])}**`, '**{{F.sales.0|num}}**', `**EBITDA ${AS.ebitdaMargin[0]}% / ${AS.ebitdaMargin[1]}%; EBIT ${n1(ebitM[0])}% / ${n1(ebitM[1])}%**`],
      ...X.withEps.map(brokerRow),
      ['Median of the four', n1(stEps('FY27E')), n1(stEps('FY28E')), '–', '–', '–'],
    ], source: 'PL, ICICI Securities and MOSL notes (15-Jul-2026); Choice ER&D review (12-Aug-2026); Kotak and JPMorgan EPS not in what we could read; GAM Research' } },
    { callout: `Our FY27E EPS (₹${n1(eps[0])}) is ${n1(Math.abs(gap('FY27E')))}% below the street median and FY28E (₹${n1(eps[1])}) ${n1(Math.abs(gap('FY28E')))}% below. Our revenue is in line (₹{{F.sales.0|num}} cr vs ₹4,111-4,178 cr) and our EBIT margin close to PL's; the gap is mostly other income and tax: we build ₹{{F.otherIncome.0|num}} cr of other income (5.8% on the Mar-26 cash and deposits, which the ₹467 cr final dividend then reduced, plus ₹45 cr of other items: about Q1FY27's run-rate), and use a 25.5% tax rate (Q1FY27 26.6%). PL's EPS implies ~₹185-205 cr of net other income. We are not making a contrarian earnings call; the debate is the multiple.` },
  ],
};
function EX() { return X.EX.labourCodesCr; }
module.exports = { forecasts };
