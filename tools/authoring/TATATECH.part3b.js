// TATATECH report, part 3b: our forecasts (USD build by segment, P&L summary, other-income build, GAM vs the street).
const X = require('./TATATECH.ctx');
const { F, A, AS, n0, n1, b, eps, SEGS, SN, UB, usd, baseUsd, usdGrowth, fxGrowth, ebitM, OI_PARTS, OI_BUILD, Q1, FY26, treIncFy26, avgTre26, yld26, EPS26ADJ, grossCash0, debt0, OT, netCash0, PL, ST, shortDate } = X;
const sg = v => `${v >= 0 ? '+' : ''}${v}%`;
const ubRow = k => [SN[k], n0(UB.baseUsdM[k]), ...[0, 1, 2].map(i => `${n0(usd[i][k])} (${sg(UB.growthPct[k][i])})`)];
const yld = AS.treasuryYield[0], op = FY26.otherIncomeParts;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: USD +${n1(usdGrowth[0])}% in FY27E then ~9%, EBITDA margin ${AS.ebitdaMargin.join('% / ')}%, EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])}; a little below PL`,
  blocks: [
    { p: `We build revenue in US dollars for the two segments and convert at ₹${UB.inrPerUsd.join(' / ')} per dollar (FY26: ₹${UB.inrPerUsdFy26}; Q1FY27 ₹${Q1.inrRealised}). FY27E Services +${UB.growthPct.services[0]}% is ~12.5% organic (Q1 run-rate, Tenneco and the Japanese OEM ramping from Q2, Germany soft) plus ~5.5 pts from ES-Tec's first full year; Technology Solutions +${UB.growthPct.ts[0]}%. From FY28E we assume Services +10% and TS +7%: new OEM programs and aerospace against an anchor that grows slowly. EBITDA margin rises from ${FY26.ebitdaPct}% (FY26) to ${AS.ebitdaMargin[0]}% in FY27E (Q2-Q4 at ~16.4%, 17.0%, 17.5%) and ${AS.ebitdaMargin[2]}% by FY29E, below FY25's 18.1%. EPS grows from ₹${n1(EPS26ADJ)} (FY26 before one-offs) to ₹${n1(eps[2])}, ~${n1(X.epsCagrFwd)}% a year, front-loaded by a ${n1((eps[0] / EPS26ADJ - 1) * 100)}% jump in FY27E. Rupee sensitivity: about 60% of revenue is billed outside India, so each 1% move in the rupee changes revenue by ~0.6% and EBITDA by a little more.` },
    { exhibit: { type: 'table', title: 'US dollar revenue build (US$ m; growth in brackets)', head: ['Segment', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...SEGS.map(ubRow),
      { hl: true, cells: ['**Total US$ revenue**', `**${n0(baseUsd)}**`, ...usd.map((u, i) => `**${n0(u.tot)} (+${n1(usdGrowth[i])}%)**`)] },
      ['₹ per US$, realised (change)', String(UB.inrPerUsdFy26), ...UB.inrPerUsd.map((x, i) => `${x} (+${n1(fxGrowth[i])}%)`)],
      { hl: true, cells: ['**Revenue, ₹ crore (= model)**', `**${n0(A.sales[b])}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
    ], source: 'FY26 segment USD revenue (Q4FY26 fact sheet); Q1FY27 transcript; GAM Research. The build is checked against model revenue in the authoring script.' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda' }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income (incl. JV share; FY26 after one-offs)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n1' },
      { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Net cash (forecasts: after borrowings and earn-out, incl. ICDs)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: `Company, GAM Research estimates. FY26 profit and EPS are after Rs107.7 cr of exceptional items (EPS Rs${n1(EPS26ADJ)} before them). Cash is gross in actual years and net of borrowings in forecasts (engine convention). Working capital stays at FY26's ~20% of revenue, so fast growth absorbs cash (~Rs${n0(F.owcChange[0])} cr in FY27E). Dividend per share for actual years is Screener payout x EPS; declared: Rs11.70 for each of FY25 and FY26 (FY26 incl. a Rs3.35 special).` } },
    { exhibit: { type: 'table', title: 'Other income: built, not plugged (₹ crore)', head: ['', 'FY26 actual', 'FY27E', 'FY28E', 'FY29E'], rows: [
      [`Treasury yield ${yld}% × opening net cash (cash + investments + ICDs − borrowings − earn-out)`, `${n1(treIncFy26)} (interest, fund gains; ${n1(yld26)}% on ₹${n0(avgTre26)} cr average gross)`, ...OI_BUILD.map(o => `${n0(o.tre)} (on ${n0(o.open)})`)],
      [`Add-back: ${yld}% on borrowings and earn-out (₹${n0(debt0)} cr + ₹${n0(FY26.earnoutCr)} cr), whose cost sits in finance costs`, 'in the line above', ...OI_PARTS.addBack.map(n0)],
      ['BMW TechWorks JV share of profit (shown below PBT by the company)', n1(FY26.jvShareCr), ...OI_PARTS.jv.map(n0)],
      ['Deferral income on the BMW option (non-cash)', n1(op.deferralIncome), ...OI_PARTS.deferral.map(n0)],
      ['FX gains', n1(op.fx), ...OI_PARTS.fx.map(n0)],
      ['Other items (lease income, contractual asset, other, less derivative losses)', n1(op.leaseIncome + op.contractualAsset + op.other + op.derivatives + 1.02), ...OI_PARTS.misc.map(n0)],
      { hl: true, cells: ['**Total other income incl. JV share (engine basis)**', `**${n0(FY26.otherIncomeCr + FY26.jvShareCr)}** (Screener: ₹${n0(A.otherIncome[b])} cr after one-offs)`, '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'] },
      ['Less finance costs (loan, leases)', n0(A.interest[b]), ...F.interest.map(n0)],
      { hl: true, cells: ['**Net**', `**${n0(FY26.otherIncomeCr + FY26.jvShareCr - A.interest[b])}**`, ...OI_BUILD.map(o => `**${n0(o.net)}**`)] },
    ], source: `AR FY26 other-income note (Rs${n1(FY26.otherIncomeCr)} cr: interest Rs${n1(op.interest)} cr incl. sub-lease, fund gains Rs${n1(op.fvtpl)} cr, sale of investments Rs${n1(op.saleOfInvestments)} cr, FX Rs${n1(op.fx)} cr, deferral Rs${n1(op.deferralIncome)} cr) and JV note; Q1FY27: other income Rs${Q1.otherIncomeCr} cr + JV Rs${Q1.jvShareCr} cr. Opening net cash FY27E Rs${n0(netCash0)} cr = Rs${n0(grossCash0)} cr cash and investments + Rs${n0(OT)} cr ICDs net of earn-out - Rs${n0(debt0)} cr borrowings. The engine adds non-cash items (JV share, deferral) to cash; ~Rs50-60 cr a year after tax.` } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['Source (date)', 'EPS FY27E', 'EPS FY28E', 'Revenue FY27E (₹ cr)', 'EBITDA margin FY27E / FY28E'], rows: [
      ['**GAM**', `**${n1(eps[0])}**`, `**${n1(eps[1])}**`, '**{{F.sales.0|num}}**', `**${AS.ebitdaMargin[0]}% / ${AS.ebitdaMargin[1]}%**`],
      [`Prabhudas Lilladher (${shortDate(PL.date)})`, n1(PL.eps.FY27E), n1(PL.eps.FY28E), n0(PL.sales.FY27E), `${PL.ebitda.FY27E}% / ${PL.ebitda.FY28E}%`],
      ['Motilal Oswal (17-Jul-26)', 'n.d.', 'n.d. (~₹23 implied by "~33x FY28E" at ~₹765)', 'n.d.', '~16-17% near term'],
      ['Q1FY27 consensus (eight brokers, pre-results)', 'n.a.', 'n.a.', 'Q1: ₹1,619 cr (actual ₹1,665 cr)', 'Q1: 16.6% (actual 16.1%)'],
    ], source: 'PL Q1FY27 note (18-Jul-2026); MOSL as reported; Informist pre-results poll (16-Jul-2026); JPMorgan, Kotak, Goldman Sachs EPS not in what we could read; GAM Research' } },
    { callout: `Our FY27E EPS (₹${n1(eps[0])}) is ${n1(Math.abs((eps[0] / PL.eps.FY27E - 1) * 100))}% ${eps[0] < PL.eps.FY27E ? 'below' : 'above'} PL and FY28E (₹${n1(eps[1])}) ${n1(Math.abs((eps[1] / PL.eps.FY28E - 1) * 100))}% ${eps[1] < PL.eps.FY28E ? 'below' : 'above'}: our revenue is slightly higher, our margins slightly lower (we do not assume the 18% exit) and our tax rate (28%) follows Q1. We are not making a contrarian earnings call; the debate is what multiple a ~11% grower with this client concentration deserves.` },
  ],
};
module.exports = { forecasts };
