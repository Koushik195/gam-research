// AFFLE report, part 3b: our forecasts (CPCU build, P&L summary, other-income build, GAM vs the street).
const X = require('./AFFLE.ctx');
const { F, A, AS, n0, n1, b, eps, CB, conv, cpcu, cpcuRev, ebitM, OI_PARTS, OI_BUILD, Q1, FY26, op, treIncFy26, tre25, tre26, avgTre26, yld26, miscFy26, grossCash0, debt0, OT, netCash0, W, shortDate, stEps, withEps } = X;
const yld = AS.treasuryYield[0];
const gap = y => (eps[y === 'FY27E' ? 0 : 1] / stEps(y) - 1) * 100;
const brokerRow = s => [`${s.broker} (${shortDate(s.date)})`, n1(s.eps.FY27E), n1(s.eps.FY28E), s.sales ? n0(s.sales.FY27E) : '–', s.ebitda ? `${s.ebitda.FY27E}% / ${s.ebitda.FY28E}%` : '–'];

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue +${AS.revenueGrowth.join('% / +')}%, EBITDA margin ${AS.ebitdaMargin.join('% / ')}%, EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])}; ${n1(Math.abs(gap('FY28E')))}% ${gap('FY28E') < 0 ? 'below' : 'above'} the street for FY28E`,
  blocks: [
    { p: `We build revenue from conversions and the CPCU rate. FY27E: conversions +${CB.conversionsGrowthPct[0]}% (Q1 +15.8%; the real-money-gaming loss drops out of the base from Q2) and CPCU +${CB.cpcuGrowthPct[0].toFixed(1)}% (Q1 +3.8% on a weaker rupee): revenue +${AS.revenueGrowth[0]}%, in line with the 20% guide and FY26's seasonality (a strong Q3). FY28E-29E: conversions +${CB.conversionsGrowthPct[1]}% and +${CB.conversionsGrowthPct[2]}%, CPCU ~+2.6%: revenue +${AS.revenueGrowth[1]}% and +${AS.revenueGrowth[2]}%, below management's 20%+ aim because growth has slowed for three years. No acquisitions are modelled. EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}: gross margin held at ~37%, people and other costs growing ~10% a year. D&A rises to ₹{{F.dep.2|num}} cr as capitalised software (₹${AS.capex.join(' / ')} cr a year) amortises. Tax ${AS.taxRate[0]}%. EPS grows from ₹${n1(A.eps[b])} (FY26) to ₹${n1(eps[2])}, ~${n1(X.epsCagrFwd)}% a year. Shares are the ${n1(F.shares)} cr of FY26 (14.09 cr in issue at 30-Sep-2026); the ${(W.outstanding / 1e5).toFixed(1)} lakh outstanding warrants are a sensitivity in the valuation chapter.` },
    { exhibit: { type: 'table', title: 'CPCU revenue build', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Converted users (m)', n1(CB.conversionsM), ...conv.map((c, i) => `${n1(c)} (+${CB.conversionsGrowthPct[i]}%)`)],
      ['Average CPCU (₹)', CB.cpcuRs.toFixed(2), ...cpcu.map((c, i) => `${c.toFixed(2)} (+${CB.cpcuGrowthPct[i].toFixed(1)}%)`)],
      ['CPCU revenue (₹ cr)', n0(FY26.cpcuRevenueCr), ...cpcuRev.map(n0)],
      ['Other revenue (~0.8%)', n0(FY26.revenueCr - FY26.cpcuRevenueCr), ...cpcuRev.map((r, i) => n0(F.sales[i] - r))],
      { hl: true, cells: ['**Revenue, ₹ crore (= model)**', `**${n0(A.sales[b])}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
    ], source: 'FY26: AR FY26 (456.01 m conversions x Rs58.93); GAM estimates. Checked against model revenue in the authoring script.' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda' }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Depreciation and amortisation', ref: 'fin.dep' }, { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Free cash flow (after capitalised software)', ref: 'fin.fcf' }, { name: 'Cash (forecasts: incl. >12-month deposits, net of debt)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: `Company, GAM Research estimates. Cash in actual years is Screener cash, bank balances and investments (excl. Rs${n0(OT)} cr of >12-month deposits net of the Explurger stake at Mar-2026); forecasts include them, are net of debt and exclude the Rs${n0(W.upfrontCr)} cr of upfront warrant money received in Jun-2026 (the engine has no capital-raise line; its income is in other income). No dividends.` } },
    { exhibit: { type: 'table', title: 'Other income: built, not plugged (₹ crore)', head: ['', 'FY26 actual', 'FY27E', 'FY28E', 'FY29E'], rows: [
      [`Treasury yield ${yld}% × opening net treasury (cash, deposits, liquid and G-sec funds − debt)`, `${n1(treIncFy26)} (deposit interest + liquid-fund gains; ${n1(yld26)}% on ₹${n0(avgTre26)} cr average)`, ...OI_BUILD.map(o => `${n0(o.tre)} (on ${n0(o.open)})`)],
      [`Upfront warrant money (₹${n0(W.upfrontCr)} cr from 18-Jun-2026) at 5%`, '–', ...OI_PARTS.warrant.map(n0)],
      ['FX gains (net)', n1(op.fx), ...OI_PARTS.fx.map(n0)],
      ['Write-backs, security-deposit interest, miscellaneous', n1(miscFy26), ...OI_PARTS.misc.map(n0)],
      ['Fair-value gains', `${n1(op.fvGain)} (FY25: ${n1(op.fy25.fvGain)})`, '–', '–', '–'],
      { hl: true, cells: ['**Total other income**', `**${n1(op.total)}** (Screener: ₹${n0(A.otherIncome[b])} cr)`, '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'] },
      ['Less finance costs', n0(A.interest[b]), ...F.interest.map(n0)],
      { hl: true, cells: ['**Net**', `**${n0(op.total - A.interest[b])}**`, ...OI_BUILD.map(o => `**${n0(o.net)}**`)] },
    ], source: `AR FY26 note 20 (Rs${n1(op.total)} cr: bank-deposit interest Rs${n1(op.bankInterest)} cr, overnight-fund gains Rs${n1(op.overnightFunds)} cr, FX Rs${n1(op.fx)} cr, other Rs${n1(miscFy26)} cr). Treasury Rs${n0(tre25)} cr (Mar-25) and Rs${n0(tre26)} cr (Mar-26). Opening net treasury FY27E Rs${n0(netCash0)} cr = Rs${n0(grossCash0)} cr (Screener cash and investments) + Rs${n0(OT)} cr deposits over 12 months (net of the Rs37 cr Explurger stake) - Rs${n0(debt0)} cr borrowings. Q1FY27 other income Rs${Q1.otherIncomeCr} cr (Rs100 cr annualised).` } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['Source (date)', 'EPS FY27E', 'EPS FY28E', 'Revenue FY27E (₹ cr)', 'EBITDA margin FY27E / FY28E'], rows: [
      ['**GAM**', `**${n1(eps[0])}**`, `**${n1(eps[1])}**`, '**{{F.sales.0|num}}**', `**${AS.ebitdaMargin[0]}% / ${AS.ebitdaMargin[1]}%**`],
      ...withEps.map(brokerRow),
      ['Median of the two', n1(stEps('FY27E')), n1(stEps('FY28E')), '–', '–'],
    ], source: 'ICICI Securities (10-Aug-2026, after Q1FY27); Mirae Asset Sharekhan (3-Feb-2026, before Q4FY26); other brokers\' estimates not public; GAM Research' } },
    { callout: `Our FY27E EPS (₹${n1(eps[0])}) is ${n1(Math.abs(gap('FY27E')))}% ${gap('FY27E') < 0 ? 'below' : 'above'} the street median and FY28E (₹${n1(eps[1])}) ${n1(Math.abs(gap('FY28E')))}% ${gap('FY28E') < 0 ? 'below' : 'above'}. Against ICICI Securities, the only post-Q1 estimate we could read, our FY27E revenue is in line (₹{{F.sales.0|num}} cr vs ₹3,247 cr) and FY28E lower (₹{{F.sales.1|num}} cr vs ₹3,887 cr) because we fade growth to ${AS.revenueGrowth[1]}%. We are not making a contrarian earnings call; the debate is the multiple.` },
  ],
};
module.exports = { forecasts };
