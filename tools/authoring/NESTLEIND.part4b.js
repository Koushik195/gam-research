// Nestlé India report, part 4b: our forecasts vs the street, main assumptions, the other-income build.
const X = require('./NESTLEIND.ctx2');
const { F, AS, BL, LBL, LINES, n0, n1, CONS, hsie, idir, pl, bob, mosl, TR, openCash, oiTreas, ttmOi, OIQ, YRS } = X;
const SF = [['Consensus (Bloomberg, Aug-26)', CONS], ['HDFC Securities (5-Aug-26)', hsie], ['ICICI Direct (23-Jul-26)', idir], ['PL Capital (22-Jul-26)', pl], ['BOB Capital (22-Jul-26)', bob]];
const est = (s, k2, f) => (s?.[k2] ? ['FY27E', 'FY28E', 'FY29E'].map(y => (s[k2][y] != null ? f(s[k2][y]) : '–')).join(' / ') : '–');
const vsCons = i => ((F.eps[i] / CONS.eps[['FY27E', 'FY28E', 'FY29E'][i]] - 1) * 100);
const pcs = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(0)}%`;

const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}, in line with consensus; slightly more revenue, slightly less margin`,
  blocks: [
    { p: `We forecast revenue of ₹{{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr for FY27-29E (+{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}), EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} on Screener's basis (after the associate's loss; ~0.2pp below the company's definition) and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} (+{{F.epsGrowth.0|pct}} on reported FY26 EPS of ₹18.15; +23% on EPS before one-offs of ₹16.84). Against Bloomberg consensus as of early August 2026 we are ${pcs(vsCons(0))} / ${pcs(vsCons(1))} / ${pcs(vsCons(2))} on EPS: a little higher on FY27E revenue (we give more weight to Q1's 25%), a little lower on FY28-29E margins (input costs, advertising). The range of broker FY28E EPS is ₹23.5 (BOB Capital) to ₹25.4 (Motilal Oswal, implied by its target). Our numbers are not where the disagreement lies; the multiple is.` },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026; FY27E / FY28E / FY29E)', head: ['', 'GAM', ...SF.map(s => s[0])], wide: [0], rows: [
      ['Revenue (₹ cr)', `${n0(F.sales[0])} / ${n0(F.sales[1])} / ${n0(F.sales[2])}`, ...SF.map(([, s]) => est(s, 'sales', n0))],
      ['EBITDA (₹ cr)', `${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])}`, ...SF.map(([, s]) => est(s, 'ebitda', n0))],
      ['EPS (₹)', `${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}`, ...SF.map(([, s]) => est(s, 'eps', n1))],
    ], source: 'GAM; HDFC Securities (5-Aug-2026; incl. Bloomberg consensus); ICICI Direct (23-Jul-2026); PL Capital and BOB Capital (22-Jul-2026). Broker EBITDA is on the company definition (before the associate loss)' } },
    { exhibit: { type: 'column', title: 'EPS: GAM in line with consensus', unit: 'EPS (₹)', x: ['FY27E', 'FY28E', 'FY29E'], series: [{ name: 'GAM', values: F.eps.map(e => Math.round(e * 10) / 10), fmt: 'n1' }, { name: 'Consensus', values: ['FY27E', 'FY28E', 'FY29E'].map(y => CONS.eps[y]), fmt: 'n1' }, { name: 'HDFC Securities', values: ['FY27E', 'FY28E', 'FY29E'].map(y => hsie.eps[y]), fmt: 'n1' }], labels: 'all', source: 'HDFC Securities (5-Aug-2026); GAM' } },
    { exhibit: { type: 'table', title: 'Our main assumptions and why', head: ['Driver', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [4], rows: [
      ...LINES.filter(k => k !== 'other').map(k => [`${LBL[k]} growth`, ...BL.growth[k].map(x => x + '%'), { milk: 'FY26 +0.8% (tonnes −2.2%); double-digit in Q1FY27 as Everyday recovered', prepared: 'FY26 +17.3%; MAGGI share gains, pet food, GST cut in the base from Q3FY27', confectionery: 'FY26 +33.3%; new capacity, KitKat share gains; cocoa risk', beverages: 'FY26 +26.0%; coffee deflation passed back over time' }[k]]),
      ['Revenue growth', '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}', 'Sum of the groups (checked in NESTLEIND.ctx.js); consensus +13.0% / +11.4% / +10.3%'],
      ['EBITDA margin (Screener basis)', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}', 'FY26 22.7%, Q1FY27 23.9%; "maintain our margin in line with our past track record"'],
      ['Capex incl. new leases (₹ cr)', ...AS.capex.map(n0), 'FY26 ₹826 cr cash + ₹123 cr leases; commitments ₹659 cr; Odisha factory'],
      ['Depreciation (₹ cr)', ...F.dep.map(n0), '7.3% of gross block (FY26 7.4%)'],
      ['Tax rate', ...AS.taxRate.map(t => t + '%'), 'FY26 26.2% before prior-year items; Q1FY27 26.4%'],
      ['Payout', ...AS.payout.map(t => t + '%'), 'FY26 66%, FY25 81%, CY21-22 89-91%'],
    ], source: 'GAM Research (assumptions.json)' } },
    { exhibit: { type: 'table', title: 'Other income: built from its parts (₹ crore)', head: ['', 'FY26 actual', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [5], rows: [
      ['Opening net cash (cash and deposits less bank borrowings)', `${n0(TR.mar25.cashTotal - TR.mar25.borrowings)}`, ...openCash.map(n0), 'FY26: Mar-25 (net debt). FY27E: Mar-26 ₹1,321 cr of cash and deposits less ₹24 cr of borrowings; then the model\'s year-end net cash after each year\'s dividend'],
      ['Treasury yield on opening balance', 'n.m.', ...AS.treasuryYield.map(x => x.toFixed(2) + '%'), 'Bank deposits up to a year ~6-6.5% at a 5.25% repo rate; Q1FY27 ₹22.5 cr on ~₹1,300 cr'],
      ['Treasury income (deposit interest + funds)', n1(TR.income.fy26.deposits + TR.income.fy26.mf), ...oiTreas.map(n0), 'Yield × opening balance; cash rose from ₹76 cr to ₹1,321 cr during FY26'],
      ['Gains on assets sold (recurring)', n1(TR.income.fy26.ppeGains), ...AS.otherIncome.map(n0), 'FY25 ₹4.1 cr, FY26 ₹4.9 cr'],
      ['Tax-free bond interest', '0 (FY25: 28.7)', '0', '0', '0', 'Bonds matured in FY25'],
      { hl: true, cells: ['**Total other income (model)**', `**${n1(TR.income.fy26.total)}**`, ...F.otherIncome.map(v => `**${n0(v)}**`), `Twelve months to Jun-26: ₹${n1(ttmOi)} cr (Screener, before exceptional items); Q1FY27 ₹${OIQ['Jun 2026']} cr`] },
    ], source: 'AR26 consolidated notes 14, 18, 25; Screener.in quarterly schedules; GAM (checked in NESTLEIND.ctx.js)' } },
    { callout: `**Reconciliation.** FY27E other income of ₹${n0(F.otherIncome[0])} cr is double FY26's ₹40 cr because FY26 began with net debt (₹731 cr of short-term borrowings at Mar-25) and ended with ₹1,296 cr of net cash; at Q1FY27's run-rate (₹${OIQ['Jun 2026']} cr a quarter) the year would be ~₹90 cr. We are slightly below that because the model deducts each year's full dividend in-year, whereas the company pays the final dividend in July and the interim in February. It is ~2% of profit before tax either way.` },
  ],
};

module.exports = { forecasts };
