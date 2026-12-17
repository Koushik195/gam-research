// SONATSOFTW report, part 3b: our forecasts (two-business build, P&L summary, other-income build, GAM vs the street).
const X = require('./SONATSOFTW.ctx');
const { F, A, AS, n0, n1, pc1, b, eps, SEG, SB, usdGrowth, fxGrowth, OI_BUILD, OIP, TY, Q1, QI, QD, FY26, op, treInc26, fxNet26, misc26, avgCash26, yld26, EPS26ADJ, grossCash0, debt0, netCash0, shortDate, stEps, D, A26, HIST } = X;
const gap = y => (eps[y === 'FY27E' ? 0 : 1] / stEps(y) - 1) * 100;
const brokerRow = s => [`${s.broker.replace(/ \(.*\)$/, '')} (${shortDate(s.date)})`, n1(s.eps.FY27E), n1(s.eps.FY28E), s.eps.FY29E ? n1(s.eps.FY29E) : '–', s.usd ? `${s.usd.FY27E} / ${s.usd.FY28E}` : '–', s.sales ? `${n0(s.sales.FY27E)} / ${n0(s.sales.FY28E)}` : '–', s.ebitda ? `${n0(s.ebitda.FY27E)} / ${n0(s.ebitda.FY28E)}` : '–'];
const cons = D.street.consensus, down = v => (v < 0 ? 'below' : 'above');

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: services US$ ${pc1(usdGrowth[0])} in FY27E at a ${SEG[0].intlM}% margin; domestic gross contribution +${SB.domGcGrowthPct[0]}%; EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])}`,
  blocks: [
    { p: `We forecast the two businesses separately and add them. **International:** Q1FY27 was US$${QI.usdM}m; we assume US$82.5m, US$83.6m and US$84.4m for Q2-Q4 as a delayed large-deal ramp-up completes, giving US$${n1(SEG[0].usd)}m for FY27E (${pc1(usdGrowth[0])}), then ${pc1(usdGrowth[1])} and ${pc1(usdGrowth[2])}. We convert at ₹${SB.inrPerUsd.join(' / ')} per dollar (FY26 realised ₹${SB.inrPerUsdFy26}; Q1FY27 ₹${n1(QI.revenueCr / QI.usdM * 10)}): the weaker rupee alone adds ${n1(fxGrowth[0])}% to FY27E services revenue. EBITDA margin ${SEG.map(s => s.intlM + '%').join(' / ')} (FY26 ${HIST.intlEbitdaPct.FY26}%; Q1FY27 ${QI.ebitdaPct}%): FY27E assumes about 17% for the remaining three quarters as utilisation recovers, not a return to Q4FY26's ${QI.ebitdaPctQ4}%, which had a one-time benefit. **Domestic:** billing +${SB.domGrowthPct.join('% / +')}%, gross contribution +${SB.domGcGrowthPct.join('% / +')}% (Q1FY27 +${QD.gcYoyPct}% on a weak base), EBITDA at ${SB.domEbitdaPctOfGc[0]}% of gross contribution (FY26 ${n1(A26.domEbitdaCr / A26.domGcCr * 100)}%; Q1FY27 ${n1(QD.ebitdaCr / QD.gcCr * 100)}%). Below EBITDA: depreciation and amortisation ₹{{F.dep.0|num}} cr (Q1FY27 ₹28 cr a quarter), finance cost falling from ₹${n0(F.interest[0])} cr to ₹${n0(F.interest[2])} cr as the dollar loans are repaid by Mar-2028, tax ${AS.taxRate.join('% / ')}%, payout ${AS.payout[0]}%. No exceptional items are forecast.` },
    { exhibit: { type: 'table', title: 'Revenue and EBITDA build (₹ crore unless stated)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], wide: [0], rows: [
      ['International revenue, US$ m (growth)', `${n1(SB.usdMFy26)} (${pc1(X.INT.fy26.usdGrowthPct)})`, ...SEG.map((s, i) => `${n1(s.usd)} (${pc1(usdGrowth[i])})`)],
      ['₹ per US$, realised (change)', String(SB.inrPerUsdFy26), ...SEG.map((s, i) => `${s.fx} (${pc1(fxGrowth[i])})`)],
      ['International revenue', n0(A26.intlRevCr), ...SEG.map(s => n0(s.intl))],
      ['International EBITDA margin', `${A26.intlEbitdaPct}%`, ...SEG.map(s => `${s.intlM}%`)],
      { hl: true, cells: ['**International EBITDA**', `**${n0(A26.intlEbitdaCr)}**`, ...SEG.map(s => `**${n0(s.intlE)}**`)] },
      ['Domestic billing (growth)', `${n0(A26.domRevCr)} (+5.9%)`, ...SEG.map((s, i) => `${n0(s.dom)} (+${SB.domGrowthPct[i]}%)`)],
      ['Domestic gross contribution (growth)', `${n0(A26.domGcCr)} (−3.5%)`, ...SEG.map((s, i) => `${n0(s.gc)} (+${SB.domGcGrowthPct[i]}%)`)],
      { hl: true, cells: ['**Domestic EBITDA**', `**${n0(A26.domEbitdaCr)}**`, ...SEG.map(s => `**${n0(s.domE)}**`)] },
      ['Inter-segment elimination (revenue)', n1(SB.elimFy26 || -18.9), ...SEG.map(s => n0(s.elim))],
      { hl: true, cells: ['**Revenue (= model)**', `**${n0(A.sales[b])}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
      { hl: true, cells: ['**EBITDA (= model)**', `**${n0(A.ebitda[b])}**`, '**{{F.ebitda.0|num}}**', '**{{F.ebitda.1|num}}**', '**{{F.ebitda.2|num}}**'] },
      ['Consolidated EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
    ], source: 'Company presentations (FY26; company EBITDA ₹741.2 cr vs ₹743 cr on Screener); GAM Research estimates. The build is checked against model revenue and EBITDA in the authoring script.' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda' }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income (actual years: incl. forex and exceptional items)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n1' },
      { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash and investments (forecasts: net of borrowings and leases)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: `Company, Screener.in, GAM Research estimates. FY24 and FY26 profit and EPS are after exceptional items (EPS before them: ₹${n1(X.EPS24ADJ)} and ₹${EPS26ADJ}); FY27E EPS growth of {{F.epsGrowth.0|chg}} is on the reported ₹${X.EPS26} and is ${pc1((eps[0] / EPS26ADJ - 1) * 100)} on EPS before exceptional items. Cash in actual years is gross (Screener); forecasts are net of borrowings and lease liabilities (₹${n0(debt0)} cr at Mar-2026), which is why FY27E looks lower. Dividend per share for actual years is Screener payout × EPS.` } },
    { exhibit: { type: 'table', title: 'Other income: built, not plugged (₹ crore)', head: ['', 'FY26 actual', 'FY27E', 'FY28E', 'FY29E'], wide: [0], rows: [
      [`Treasury yield ${TY[0]}% × opening net treasury (cash and investments less borrowings and leases; nil if negative)`, `${n1(treInc26)} (${n1(yld26)}% on ₹${n0(avgCash26)} cr average gross cash)`, ...OI_BUILD.map(o => `${n0(o.tre)} (on ${n0(o.open)})`)],
      [`Add-back: ${TY[0]}% on the cash that the line above nets against debt`, 'in the line above', ...OIP.addBack.map(n0)],
      ['Forex: translation gain less derivative loss', `${n1(fxNet26)} (gain ${n1(op.fxGain)} less ${n1(Math.abs(op.derivativeLoss))})`, ...OIP.forex.map(n0)],
      ['Miscellaneous income and write-backs', n1(misc26), ...OIP.misc.map(n0)],
      { hl: true, cells: ['**Total other income**', `**${n1(FY26.otherIncomeCr)}** (Screener: ₹${n0(A.otherIncome[b])} cr after ₹${n1(Math.abs(FY26.exceptionalNetCr))} cr of exceptional items)`, '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'] },
      ['Less finance costs (dollar term loans, leases)', n1(FY26.financeCostCr), ...F.interest.map(n0)],
      { hl: true, cells: ['**Net**', `**${n1(FY26.otherIncomeCr - FY26.financeCostCr)}**`, ...OI_BUILD.map(o => `**${n0(o.net)}**`)] },
    ], source: `AR FY26 note 19.2 (interest ₹${op.interest} cr, mutual-fund gains ₹${op.mfGains} cr, forex gain ₹${op.fxGain} cr, derivative loss ₹${Math.abs(op.derivativeLoss)} cr). Opening net treasury FY27E −₹${n0(Math.abs(netCash0))} cr = ₹${n0(grossCash0)} cr of cash and investments − ₹${n0(debt0)} cr of loans and leases (Screener basis). FY27E forex is the Q1FY27 loss of ₹${Q1.fxLossCr} cr only; FY26's gain came from the rupee's fall and is not carried.` } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['Source (date)', 'EPS FY27E', 'EPS FY28E', 'EPS FY29E', 'International US$ m FY27E / FY28E', 'Revenue FY27E / FY28E (₹ cr)', 'EBITDA FY27E / FY28E (₹ cr)'], rows: [
      ['**GAM**', `**${n1(eps[0])}**`, `**${n1(eps[1])}**`, `**${n1(eps[2])}**`, `**${n1(SEG[0].usd)} / ${n1(SEG[1].usd)}**`, '**{{F.sales.0|num}} / {{F.sales.1|num}}**', '**{{F.ebitda.0|num}} / {{F.ebitda.1|num}}**'],
      ...X.withEps.map(brokerRow),
      [`Median of the ${X.withEps.length}`, n1(stEps('FY27E')), n1(stEps('FY28E')), '–', '–', '–', '–'],
    ], source: `Emkay Global (7-Aug-2026) and ICICI Direct (10-Aug-2026) result notes; Deven Choksey and IDBI Capital estimates not seen; an EPS consensus was not available to us (target consensus: ₹${n0(cons.avgTp)}, ${cons.analysts} analysts, 21-Aug-2026); GAM Research` } },
    { callout: `Our FY27E EPS (₹${n1(eps[0])}) is ${n1(Math.abs(gap('FY27E')))}% ${down(gap('FY27E'))} the median of the two notes we read and FY28E (₹${n1(eps[1])}) ${n1(Math.abs(gap('FY28E')))}% ${down(gap('FY28E'))}; we sit next to ICICI Direct (₹${X.ICI.eps.FY28E}) and ${n1(Math.abs((eps[1] / X.EMK.eps.FY28E - 1) * 100))}% below Emkay (₹${X.EMK.eps.FY28E}). The difference with Emkay is EBITDA (₹${n0(X.EMK.ebitda.FY28E)} cr vs our ₹${n0(F.ebitda[1])} cr in FY28E), which comes from faster US$ growth (+7.4% vs our ${pc1(usdGrowth[1])}). EPS growth from FY26 (before exceptional items) to FY29E is ${n1(X.epsCagrFwd)}% a year on our numbers.` },
  ],
};
module.exports = { forecasts };
