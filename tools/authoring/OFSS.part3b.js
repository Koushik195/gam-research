// OFSS report, part 3b: our forecasts (revenue-stream build, P&L summary, other-income build, GAM vs the street).
const X = require('./OFSS.ctx2');
const { F, A, AS, n0, n1, b, eps, RB, OI_PARTS, OI_BUILD, oiQ1, intFy26, intFy25, fxFy26, OIP, cr, CH, gapEps, gapRev, EPS26ADJ, EPS27ADJ, deal27PerSh, ebitda27Adj, sales27Adj, m27q24 } = X;
const sg = v => `${v >= 0 ? '+' : ''}${v}%`, yld = AS.treasuryYield;
const chM = y => CH.ebitdaMarginPct[y], ourM = i => n1(F.ebitda[i] / F.sales[i] * 100);

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: underlying EPS ~8% a year; FY27E reported EPS ₹${n1(eps[0])} includes ~₹${n1(deal27PerSh)} from the deal`,
  blocks: [
    { p: `We build revenue by stream. FY27E = Q1 actual (incl. the ₹${n0(RB.deal)} cr licence) plus Q2-Q4 grown on last year's Q2-Q4 (licence +${RB.q2toQ4GrowthPct[0]}%, maintenance +${RB.q2toQ4GrowthPct[1]}%, consulting +${RB.q2toQ4GrowthPct[2]}%, services +${RB.q2toQ4GrowthPct[3]}%; ~6 points of each is the rupee), less our estimate of the US bank's lost maintenance (from Q2) and consulting (after the transition). FY28E-29E grow 7-8% a year on underlying FY27 (5.5-6.5% in constant currency plus 1.5% rupee). EBITDA margin: Q1 actual plus ${n1(m27q24)}% on Q2-Q4 (FY26 Q2-Q4 underlying 46.5%, plus the rupee and severance savings), then ${AS.ebitdaMargin[1]}%. Other income is built from treasury yield and itemised parts, not plugged. Tax ${AS.taxRate[0]}%, payout ${AS.payout[0]}%. EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])}; before one-offs FY27E is ₹${n1(EPS27ADJ)}, +${n1((EPS27ADJ / EPS26ADJ - 1) * 100)}% on FY26's ₹${n1(EPS26ADJ)}, then +${n1((eps[1] / EPS27ADJ - 1) * 100)}% and +${n1((eps[2] / eps[1] - 1) * 100)}%. Reported FY28E EPS falls ${n1(Math.abs(F.epsGrowth[1]))}% as the deal drops out.` },
    { exhibit: { type: 'table', title: 'FY27E revenue build by stream (₹ crore)', head: ['Stream', 'Q1FY27 actual', 'Q2-Q4 FY26', 'Growth', 'Less: US-bank loss', 'Q2-Q4 FY27E', 'FY27E', 'of which deal'], rows: [
      ...RB.streams.map((k, i) => [RB.names[k], n0(RB.Q1FY27[i]), n0(RB.Q2toQ4FY26[i]), sg(RB.q2toQ4GrowthPct[i]), RB.bankLoss.FY27E[i] ? `−${RB.bankLoss.FY27E[i]}` : '–', n0(X.q24[i]), n0(RB.FY27E[i]), i === 0 ? n0(RB.deal) : '–']),
      { hl: true, cells: ['**Total (= model)**', `**${n0(3125)}**`, `**${n0(RB.Q2toQ4FY26.reduce((s, x) => s + x, 0))}**`, '', `**−${RB.bankLoss.FY27E.reduce((s, x) => s + x, 0)}**`, `**${n0(X.q24.reduce((s, x) => s + x, 0))}**`, '**{{F.sales.0|num}}**', `**${n0(RB.deal)}**`] },
    ], source: 'OFSS press releases (quarterly streams; Q2-Q3 FY26 from rounded % of products revenue); GAM estimates. FY28E-29E stream growth in assumptions.json revenueBuild.' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda' }, { name: 'EBIT margin', ref: 'fin.ebitMargin', fmt: 'pct' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (forecasts: net of leases)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: `Company, GAM Research estimates. FY27E includes the deal (revenue ₹${n0(RB.deal)} cr) and severance; before them FY27E revenue ₹${n0(sales27Adj)} cr, EBITDA ₹${n0(ebitda27Adj)} cr, EPS ₹${n1(EPS27ADJ)}. Cash is gross in actual years and net of lease liabilities in forecasts (engine convention).` } },
    { exhibit: { type: 'table', title: 'Other income: built, not plugged (₹ crore)', head: ['', 'FY25 actual', 'FY26 actual', 'Q1FY27 actual', 'FY27E', 'FY28E', 'FY29E'], rows: [
      [`Interest on cash (forecast: yield ${yld.join(' / ')}% × opening net cash)`, n0(intFy25), n0(intFy26), '~58 (incl. FX)', ...OI_BUILD.map(o => `${n0(o.tre)} (on ${n0(o.open)})`)],
      ['FX gain less derivative (hedge) loss', '−20', n0(fxFy26), 'in the line above', ...OI_PARTS.fx.map(n0)],
      ['Interest on income-tax refunds (one-off; stripped in valuation)', '45', n0(cr(OIP.taxRefundInterestRsM)), '–', ...OI_PARTS.refund.map(n0)],
      ['Other income linked to the US-bank agreement (one-off)', '–', '–', n1(OI_PARTS.deal[0]), ...OI_PARTS.deal.map(v => (v ? n1(v) : '–'))],
      ['Miscellaneous (sublease, asset sales, other)', '9', n0(cr(OIP.miscRsM + OIP.ppeRsM)), '–', ...OI_PARTS.misc.map(n0)],
      { hl: true, cells: ['**Total other income**', `**${n0(A.otherIncome[b - 1])}**`, `**${n0(A.otherIncome[b])}**`, `**${n1(oiQ1)}**`, '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'] },
    ], source: 'AR FY25 and FY26 note 18 (other income); Q1FY27 press release (interest and other income ₹776 m) and results filing (₹19.1 cr deal-linked); GAM Research. The dividend to shareholders is paid in May, so average cash is well below the opening balance the yield is applied to.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (Choice Institutional Equities, 24-Jul-2026)', head: ['', 'FY27E GAM', 'FY27E Choice', 'FY28E GAM', 'FY28E Choice', 'FY29E GAM', 'FY29E Choice'], rows: [
      ['Revenue (₹ cr)', '{{F.sales.0|num}}', n0(CH.revenue.FY27E), '{{F.sales.1|num}}', n0(CH.revenue.FY28E), '{{F.sales.2|num}}', n0(CH.revenue.FY29E)],
      ['EBITDA margin', `${ourM(0)}%`, `${chM('FY27E')}%`, `${ourM(1)}%`, `${chM('FY28E')}%`, `${ourM(2)}%`, `${chM('FY29E')}%`],
      { hl: true, cells: ['**EPS (₹)**', `**${n1(eps[0])}**`, `**${n1(CH.eps.FY27E)}**`, `**${n1(eps[1])}**`, `**${n1(CH.eps.FY28E)}**`, `**${n1(eps[2])}**`, `**${n1(CH.eps.FY29E)}**`] },
      ['GAM vs Choice: revenue / EPS', `${n1(gapRev('FY27E'))}% / ${n1(gapEps('FY27E'))}%`, '', `${n1(gapRev('FY28E'))}% / ${n1(gapEps('FY28E'))}%`, '', `${n1(gapRev('FY29E'))}% / ${n1(gapEps('FY29E'))}%`, ''],
    ], source: 'Choice Institutional Equities (24-Jul-2026; EPS on its share count); GAM Research' } },
    { callout: `**Where we differ:** on FY27 we are close to Choice (both include the deal). From FY28 we assume slower growth (~7% vs ~14% ex-deal at Choice) and a lower margin (${AS.ebitdaMargin[1]}% vs ${chM('FY28E')}-${chM('FY29E')}%): we take out the US bank's recurring fees and do not assume the Q4FY26-Q1FY27 licence strength repeats. By FY29E our EPS is ${n1(Math.abs(gapEps('FY29E')))}% below Choice's. Even on Choice's EPS, our ${X.peMult}x multiple would give ~₹${n0(Math.round(X.peMult * (CH.eps.FY28E + CH.eps.FY29E) / 2 / 10) * 10)}: the multiple, not the earnings, drives our rating.` },
  ],
};
module.exports = { forecasts };
